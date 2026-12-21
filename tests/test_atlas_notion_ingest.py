import unittest

from scripts.atlas_notion_ingest import (
    IntakeError,
    build_intake,
    find_report,
    fingerprint,
    split_report,
)


def block(text, kind="paragraph"):
    return {
        "type": kind,
        kind: {"rich_text": [{"plain_text": text}]},
    }


class IntakeTests(unittest.TestCase):

    def test_original_audit_separation(self):
        data = [
            block("Original test"),
            block("Claude Independent Audit", "heading_2"),
            block("Audit test"),
        ]

        original, audit = split_report(data)
        self.assertEqual(len(original), 1)
        self.assertEqual(len(audit), 2)

    def test_missing_audit(self):
        result = build_intake(
            "fixture-id", "2026-12-21", [block("Test")]
        )
        self.assertEqual(result["audit_status"], "AUDIT_PENDING")

    def test_multiple_audits(self):
        data = [
            block("Claude Independent Audit", "heading_2"),
            block("Claude Independent Audit", "heading_2"),
        ]
        with self.assertRaises(IntakeError):
            split_report(data)

    def test_report_duplicate(self):
        report = {
            "type": "child_page",
            "child_page": {
                "title": "2026-12-21 — Daily Global Strategy Brief"
            },
        }
        with self.assertRaises(IntakeError):
            find_report([report, report], "2026-12-21")

    def test_hash_stability(self):
        self.assertEqual(
            fingerprint({"a": 1, "b": 2}),
            fingerprint({"b": 2, "a": 1}),
        )

    def test_hash_change(self):
        self.assertNotEqual(
            fingerprint([block("First")]),
            fingerprint([block("Revised")]),
        )


if __name__ == "__main__":
    unittest.main()
