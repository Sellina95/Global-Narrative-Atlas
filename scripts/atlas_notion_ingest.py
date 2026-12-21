"""Global Narrative Atlas: read-only daily intake."""

import os
import json
import hashlib
import sys
import urllib.request
import urllib.parse
import urllib.error
from datetime import datetime, date
from zoneinfo import ZoneInfo


class IntakeError(Exception):
    pass


def kst_today():
    return datetime.now(ZoneInfo("Asia/Seoul")).date().isoformat()


def get_blocks(page_id, token):
    blocks = []
    cursor = None
    seen_cursors = set()

    for _ in range(100):
        params = {"page_size": 100}

        if cursor:
            params["start_cursor"] = cursor

        url = (
            f"https://api.notion.com/v1/blocks/{page_id}/children?"
            + urllib.parse.urlencode(params)
        )

        request = urllib.request.Request(
            url,
            headers={
                "Authorization": f"Bearer {token}",
                "Notion-Version": "2026-03-11",
            },
        )

        try:
            with urllib.request.urlopen(
                request, timeout=30
            ) as response:
                data = json.load(response)
        except urllib.error.HTTPError as e:
            raise IntakeError(f"Notion HTTP {e.code}") from None
        except Exception:
            raise IntakeError("Notion connection error") from None

        blocks.extend(data.get("results", []))

        if not data.get("has_more"):
            return blocks

        cursor = data.get("next_cursor")

        if not cursor or cursor in seen_cursors:
            raise IntakeError("Invalid pagination")

        seen_cursors.add(cursor)

    raise IntakeError("Pagination safety limit exceeded")


def find_report(blocks, target_date):
    matches = [
        b for b in blocks
        if b.get("type") == "child_page"
        and not b.get("archived", False)
        and b.get("child_page", {}).get("title", "").startswith(
            target_date
        )
        and "Daily Global Strategy Brief" in
        b.get("child_page", {}).get("title", "")
    ]

    if len(matches) != 1:
        raise IntakeError(
            f"Expected one daily report, found {len(matches)}"
        )

    return matches[0]


def block_text(block):
    kind = block.get("type", "")
    return "".join(
        item.get("plain_text", "")
        for item in block.get(kind, {}).get("rich_text", [])
    )


def split_report(blocks):
    boundaries = [
        i for i, b in enumerate(blocks)
        if b.get("type", "").startswith("heading_")
        and block_text(b).strip().casefold()
        == "claude independent audit"
    ]

    if len(boundaries) > 1:
        raise IntakeError("Multiple audit boundaries")

    if not boundaries:
        return blocks, []

    boundary = boundaries[0]

    return blocks[:boundary], blocks[boundary:]


def fingerprint(value):
    encoded = json.dumps(
        value,
        ensure_ascii=False,
        sort_keys=True,
        separators=(",", ":"),
    ).encode("utf-8")

    return hashlib.sha256(encoded).hexdigest()


def build_intake(report_id, target_date, blocks):
    original, audit = split_report(blocks)

    if not original:
        raise IntakeError("Original report missing")

    return {
        "schema_version": "0.1",
        "report_id": report_id,
        "publication_date_kst": target_date,
        "original_blocks": original,
        "audit_blocks": audit,
        "original_sha256": fingerprint(original),
        "audit_sha256": fingerprint(audit),
        "audit_status": (
            "AUDIT_PRESENT" if audit else "AUDIT_PENDING"
        ),
        "integration_status": "STAGING_ONLY",
    }


def main():
    token = os.environ.get("NOTION_API_TOKEN")
    parent = os.environ.get("NOTION_PARENT_PAGE_ID")
    target_date = os.environ.get("ATLAS_TARGET_DATE") or kst_today()

    if not token or not parent:
        raise IntakeError("Required secret missing")

    try:
        date.fromisoformat(target_date)
    except ValueError:
        raise IntakeError("Invalid target date") from None

    if target_date > kst_today():
        raise IntakeError("Future date prohibited")

    parent_blocks = get_blocks(parent, token)
    report = find_report(parent_blocks, target_date)
    blocks = get_blocks(report["id"], token)

    intake = build_intake(report["id"], target_date, blocks)

    print("PASS: Daily report located")
    print("PASS: Original section isolated")
    print("PASS: Snapshot fingerprints computed")

    if intake["audit_status"] == "AUDIT_PENDING":
        print("HOLD: Claude audit not available")
        return 2

    print("PASS: Claude audit section isolated")
    print("PASS: Staging payload built in memory")
    print("No private content persisted or exported")
    print("STAGING SUCCESS")

    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except IntakeError as e:
        print(f"FAIL: {e}")
        sys.exit(1)
