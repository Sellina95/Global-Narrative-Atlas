"""Offline publication rollover: fixtures never touch the public reader."""
import json
from unittest.mock import patch
from scripts import atlas_public_release as release
from scripts.atlas_notion_ingest import IntakeError
import test_atlas_a_gate as fixtures
import unittest

class YearBoundaryTests(unittest.TestCase):
    # Reuse the isolated fixture setup without inheriting the A tests.
    setUp = fixtures.GateTests.setUp
    mock_blocks = fixtures.GateTests.mock_blocks

    def test_rollover_keeps_previous_year(self):
        previous = {"date":"2026-12-31","topics":[]}
        self.path.write_text(release.PREFIX+json.dumps([previous])+";\n")
        target="2027-01-01"
        self.report=fixtures.page("report",target+" — Daily Global Strategy Brief")
        self.public=fixtures.page("public",target+" — Atlas Public Release")
        self.payload["date"]=target
        with patch.object(release,"kst_today",return_value=target),self.mock_blocks():
            self.assertEqual(release.run(target,True),"ready")
            self.assertEqual(release.run(target,True),"unchanged")
        history=release.read_history(self.path)
        self.assertEqual([x["date"] for x in history],["2026-12-31",target])
        self.assertEqual(history[0],previous)
        self.assertEqual(history[1]["topics"][0]["id"],"daily-2027-01-01-01")

    def test_future_still_rejected(self):
        before=self.path.read_bytes()
        with patch.object(release,"kst_today",return_value="2026-12-31"):
            with self.assertRaises(IntakeError):
                release.run("2027-01-01",True)
        self.assertEqual(self.path.read_bytes(),before)

    def test_historical_lower_bound_preserved(self):
        with self.assertRaises(IntakeError):
            release.run("2026-12-21",True)

    def test_invalid_calendar_date_rejected(self):
        with self.assertRaises(ValueError):
            release.run("2027-02-29",True)
