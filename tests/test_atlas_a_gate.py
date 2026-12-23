"""A-stage offline checks. Never access Notion or deploy fixtures."""
import copy
import json
import os
import subprocess
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from scripts import atlas_public_release as release
from scripts.atlas_notion_ingest import IntakeError, split_report
from test_atlas_public_release import fixture, URL

DATE = "2026-12-23"
WORKFLOW = Path(".github/workflows/atlas-daily-intake.yml").resolve()

def block(kind, text="", href=None):
    return {"type": kind, kind: {"rich_text": [{"plain_text": text, "href": href}]}}

def page(id_, title):
    return {"id": id_, "type": "child_page", "child_page": {"title": title}}

class GateTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        cwd = os.getcwd()
        os.chdir(self.temp.name)
        self.addCleanup(os.chdir, cwd)
        Path("dist").mkdir()
        self.path = Path("dist/daily-public.js")
        self.path.write_text(release.PREFIX + "[];\n")
        self.original = [block("paragraph", "ARCHIVE_VERIFIED | 2026-12-23 | 07:35 KST"),
                         block("paragraph", "Source", URL),
                         block("heading_2", "Claude Independent Audit")]
        self.report = page("report", DATE + " — Daily Global Strategy Brief")
        self.public = page("public", DATE + " — Atlas Public Release")
        self.payload = fixture()
        self.payload["date"] = DATE
        self.env = patch.dict(os.environ, {"NOTION_API_TOKEN": "fixture", "NOTION_PARENT_PAGE_ID": "parent"})
        self.env.start()
        self.addCleanup(self.env.stop)
        day = patch.object(release, "kst_today", return_value=DATE)
        day.start()
        self.addCleanup(day.stop)

    def mock_blocks(self, children=None):
        return patch.object(release, "get_blocks", side_effect=lambda id_, tok: {
            "parent": children if children is not None else [self.report, self.public],
            "report": self.original,
            "public": [block("code", json.dumps(self.payload))]
        }[id_])

    def test_normal_release_fixture(self):
        with self.mock_blocks():
            self.assertEqual(release.run(DATE, True), "ready")
        self.assertEqual(release.read_history(self.path)[0]["date"], DATE)

    def test_failed_read_no_public_write(self):
        before = self.path.read_bytes()
        with patch.object(release, "get_blocks", side_effect=IntakeError("Notion connection error")):
            with self.assertRaises(IntakeError):
                release.run(DATE, True)
        self.assertEqual(self.path.read_bytes(), before)

    def test_duplicate_report_hold(self):
        with self.mock_blocks([self.report, self.report, self.public]):
            with self.assertRaises(IntakeError):
                release.run(DATE, True)
        self.assertEqual(release.read_history(self.path), [])

    def test_late_json_recovery(self):
        with self.mock_blocks([self.report]):
            with self.assertRaises(IntakeError):
                release.run(DATE, True)
        self.assertEqual(release.read_history(self.path), [])
        with self.mock_blocks():
            self.assertEqual(release.run(DATE, True), "ready")

    def test_already_published_immutable(self):
        with self.mock_blocks():
            release.run(DATE, True)
        before = self.path.read_bytes()
        with patch.object(release, "get_blocks", side_effect=AssertionError("should not call Notion")):
            self.assertEqual(release.run(DATE, True), "unchanged")
        self.assertEqual(self.path.read_bytes(), before)

    def test_draft_and_link_boundaries(self):
        self.payload["review_status"] = "HOLD"
        with self.mock_blocks():
            with self.assertRaises(IntakeError):
                release.run(DATE, True)
        self.assertEqual(release.read_history(self.path), [])
        self.payload["review_status"] = "APPROVED_FOR_PUBLICATION"
        nested = block("paragraph", "nested", URL)
        for kind in ("code", "toggle", "table", "column_list"):
            b = block(kind, "not eligible", URL)
            b["children"] = [nested]
            b["has_children"] = True
            original, audit = split_report([b, block("heading_2", "Claude Independent Audit"), nested])
            self.assertEqual(release.source_urls(original), set())
        self.assertEqual(release.source_urls([block("paragraph", "eligible", URL)]), {URL})

    def test_existing_redeploy_route(self):
        # Test the unchanged workflow mode's actual shell and static conditions.
        text = WORKFLOW.read_text()
        self.assertIn('if: needs.prepare.outputs.deploy == \'true\'', text)
        self.assertIn("if: steps.mode.outputs.deploy == 'true'\n        id: package", text)
        self.assertIn("if ! git diff --quiet -- dist/daily-public.js; then", text)
        self.assertIn("uses: actions/deploy-pages@v4", text)
        self.assertIn("Verify public reader payload", text)
        self.assertIn('cron: "37 0 * * *"', text)
        self.assertIn('cron: "37 1 * * *"', text)
        self.assertIn('cron: "7 3 * * *"', text)
        mode = text.split('        run: |\n', 1)[1].split('\n      - uses:',1)[0]
        mode = "\n".join(line[10:] for line in mode.splitlines())
        output = Path("out").resolve()
        subprocess.run(["bash", "-e", "-c", mode], check=True,
                       env={**os.environ, "EVENT":"schedule", "READY":"true", "AUTO":"true",
                            "MANUAL":"", "GITHUB_OUTPUT":str(output)})
        self.assertEqual(output.read_text().strip(), "deploy=true")
        # A duplicate release returns success and leaves the snapshot unchanged.
        with self.mock_blocks():
            release.run(DATE, True)
        before = self.path.read_bytes()
        self.assertEqual(release.run(DATE, True), "unchanged")
        self.assertEqual(self.path.read_bytes(), before)

if __name__ == "__main__":
    unittest.main()
