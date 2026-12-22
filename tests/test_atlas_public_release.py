import copy
import unittest
from scripts.atlas_public_release import validate, source_urls, IntakeError

URL="https://www.federalreserve.gov/newsevents/pressreleases/example.htm"
def fixture():
    return {"schema_version":1,"date":"2026-12-22","review_status":"APPROVED_FOR_PUBLICATION","topics":[
        {"title":"Test release","publisher":"Federal Reserve","regions":["US"],"layer":"policy","themes":["N03"],
         "note":"The hypothetical fixture describes a release.","why":"Relevant to monetary conditions.",
         "known":"Publication date only; test fixture.","limit":"Fixture only; no actual market effect established.",
         "sources":[{"publisher":"Federal Reserve","title":"Test release","url":URL,"published":"Time unknown"}]}]}
class ReleaseTests(unittest.TestCase):
    def test_valid(self):
        r=validate(fixture(),"2026-12-22",{URL})
        self.assertEqual(r["topics"][0]["id"],"daily-2026-12-22-01")
    def test_no_approval(self):
        p=fixture();p["review_status"]="DRAFT"
        with self.assertRaises(IntakeError): validate(p,"2026-12-22",{URL})
    def test_source_not_in_original(self):
        with self.assertRaises(IntakeError): validate(fixture(),"2026-12-22",set())
    def test_private_url(self):
        p=fixture();p["topics"][0]["sources"][0]["url"]="https://app.notion.com/p/private"
        with self.assertRaises(IntakeError): validate(p,"2026-12-22",{"https://app.notion.com/p/private"})
    def test_nonenglish(self):
        p=fixture();p["topics"][0]["note"]="한국어"
        with self.assertRaises(IntakeError): validate(p,"2026-12-22",{URL})
    def test_duplicate(self):
        p=fixture();p["topics"].append(copy.deepcopy(p["topics"][0]))
        with self.assertRaises(IntakeError): validate(p,"2026-12-22",{URL})
    def test_extra_field(self):
        p=fixture();p["topics"][0]["notion_id"]="private"
        with self.assertRaises(IntakeError): validate(p,"2026-12-22",{URL})
    def test_tag(self):
        p=fixture();p["topics"][0]["themes"]=["N09"]
        with self.assertRaises(IntakeError): validate(p,"2026-12-22",{URL})
    def test_source_extraction(self):
        self.assertEqual(source_urls([{"type":"paragraph","paragraph":{"rich_text":[{"href":URL}]}}]),{URL})
