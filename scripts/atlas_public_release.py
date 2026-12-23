"""Fail-closed public reader projection. Never write raw Notion blocks or audit text."""
import argparse
import json
import re
from pathlib import Path
from urllib.parse import urlsplit
from datetime import date
from scripts.atlas_notion_ingest import (
    IntakeError, get_blocks, find_report, split_report, block_text, kst_today,
)
import os

PREFIX = "const dailyPublications="
REGIONS = set("WORLD US EU ME KR CN JP GB IN DE FR CA RU UA AU MX BR TW VE".split())
LAYERS = set("policy macro energy industry trade market geo".split())
THEMES = {f"N{i:02d}" for i in range(1,9)}
DOMAINS = set("wsj.com ft.com reuters.com nytimes.com apnews.com yna.co.kr en.yna.co.kr abcnews.com federalreserve.gov bls.gov ecb.europa.eu bok.or.kr iea.org sec.gov congress.gov census.gov bea.gov marketscreener.com".split())
FIELDS = {"title","regions","layer","themes","publisher","note","why","known","sources","limit"}
SOURCE_FIELDS = {"publisher","title","url","published"}
SAFE = re.compile(r"[\u1100-\u11ff\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]|https?://|notion\.so|notion\.com|chatgpt\.site|turn\d+(?:news|search|view)\d+|[<>\x00-\x1f]", re.I)

def reject(msg):
    raise IntakeError(msg)

def valid_text(value, max_len):
    return isinstance(value,str) and 0 < len(value.strip()) <= max_len and not SAFE.search(value)

def valid_url(url):
    if not isinstance(url,str) or len(url)>1024:
        return False
    try:
        p=urlsplit(url)
        host=p.hostname or ""
        return (p.scheme=="https" and not p.username and not p.password and not p.port
                and bool(p.path.strip("/")) and not p.fragment
                and not any(x in p.query.lower() for x in ("token=", "key=", "secret=", "signature="))
                and any(host==d or host.endswith("."+d) for d in DOMAINS))
    except ValueError:
        return False

def source_urls(blocks):
    result=set()
    for b in blocks:
        # Only ordinary top-level links from the first-issued section qualify.
        # Never traverse children (tables, toggles, columns) or code blocks.
        if b.get("type") not in {"paragraph", "bulleted_list_item", "numbered_list_item"}:
            continue
        data=b.get(b.get("type",""),{})
        for item in data.get("rich_text",[]):
            url=item.get("href") or (item.get("text",{}).get("link") or {}).get("url")
            if url: result.add(url)
    return result

def validate(payload, target, permitted_urls):
    if not isinstance(payload,dict) or set(payload)!={"schema_version","date","review_status","topics"}:
        reject("Invalid public release envelope")
    if payload["schema_version"]!=1 or payload["date"]!=target or payload["review_status"]!="APPROVED_FOR_PUBLICATION":
        reject("Public release approval or date missing")
    topics=payload["topics"]
    if not isinstance(topics,list) or not 1<=len(topics)<=20:
        reject("Invalid topic count")
    out=[]
    titles=set()
    for i,t in enumerate(topics,1):
        if not isinstance(t,dict) or set(t)!=FIELDS: reject("Invalid topic fields")
        for k,n in {"title":180,"publisher":100,"note":800,"why":500,"known":200,"limit":350}.items():
            if not valid_text(t[k],n): reject("Invalid public text: "+k)
        title=t["title"].casefold().strip()
        if title in titles: reject("Duplicate topic title")
        titles.add(title)
        for k,allowed in (("regions",REGIONS),("themes",THEMES)):
            v=t[k]
            if not isinstance(v,list) or not v or not all(isinstance(x,str) and x in allowed for x in v) or len(v)!=len(set(v)): reject("Invalid tags: "+k)
        if t["layer"] not in LAYERS: reject("Invalid layer")
        if not isinstance(t["sources"],list) or not 1<=len(t["sources"])<=4: reject("Missing public source")
        for s in t["sources"]:
            if not isinstance(s,dict) or set(s)!=SOURCE_FIELDS: reject("Invalid source fields")
            if not valid_url(s["url"]) or s["url"] not in permitted_urls: reject("Source not present in first-issued brief or not allowed")
            if not all(valid_text(s[k],200) for k in ("publisher","title","published")): reject("Invalid source metadata")
        out.append({**t,"id":f"daily-{target}-{i:02}","date":target,"kind":"brief",
                    "sources":[{**s,"candidate":False} for s in t["sources"]]})
    return {"date":target,"topics":out}

def read_history(path):
    raw=path.read_text(encoding="utf-8").strip()
    if not raw.startswith(PREFIX) or not raw.endswith(";"): reject("Invalid public history")
    v=json.loads(raw[len(PREFIX):-1])
    if not isinstance(v,list) or len({x["date"] for x in v})!=len(v): reject("Invalid history dates")
    return v

def run(target, apply):
    if date.fromisoformat(target).isoformat()!=target or target>kst_today():
        reject("Invalid or future date")
    if target<"2026-12-22" or target>"2026-12-31":
        reject("Date outside supported new-release range; 2027 requires year navigation")
    token=os.environ.get("NOTION_API_TOKEN")
    parent=os.environ.get("NOTION_PARENT_PAGE_ID")
    if not token or not parent: reject("Missing Notion connection")
    path=Path("dist/daily-public.js")
    hist=read_history(path)
    if target in {x["date"] for x in hist}:
        print("ALREADY_PUBLISHED: immutable date")
        return "unchanged"
    children=get_blocks(parent,token)
    report=find_report(children,target)
    original,audit=split_report(get_blocks(report["id"],token))
    if not original or not audit: reject("Original or independent audit missing")
    title=f"{target} — Atlas Public Release"
    releases=[b for b in children if b.get("type")=="child_page" and not b.get("archived") and b.get("child_page",{}).get("title")==title]
    if len(releases)!=1: reject("Expected exactly one approved public release page")
    blocks=get_blocks(releases[0]["id"],token)
    codes=[b for b in blocks if b.get("type")=="code"]
    if len(codes)!=1 or codes[0].get("has_children"): reject("Expected one JSON code block")
    payload=json.loads(block_text(codes[0]))
    release=validate(payload,target,source_urls(original))
    if apply:
        # Only sanitized projection is ever saved; no private block data or IDs.
        hist.append(release)
        path.write_text(PREFIX+json.dumps(sorted(hist,key=lambda x:x["date"]),ensure_ascii=True,separators=(",",":"))+";\n",encoding="utf-8")
    print(f"PASS: validated {len(release['topics'])} public topics; "+("projection saved" if apply else "dry run; no files changed"))
    return "ready"

if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("--apply",action="store_true")
    args=parser.parse_args()
    try:
        status=run(os.environ.get("ATLAS_TARGET_DATE") or kst_today(),args.apply)
        if os.environ.get("GITHUB_OUTPUT"):
            with open(os.environ["GITHUB_OUTPUT"],"a") as f: f.write("status="+status+"\n")
    except (IntakeError,ValueError,KeyError,TypeError, OSError) as e:
        # Do not print raw exception messages from JSON or filesystem.
        print("HOLD: "+(str(e) if isinstance(e,IntakeError) else "Input or storage validation error"))
        raise SystemExit(1)
