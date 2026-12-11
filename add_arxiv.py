#!/usr/bin/env python3
"""One-click paper ingestion tool for Research Atlas (arXiv API + Zotero CSL-JSON).

Usage examples:
  python add_arxiv.py 2604.15483 --domain embodied --track emb-vla --tier 1
  python add_arxiv.py https://arxiv.org/abs/2503.11651 --domain 3d-spatial --label "VGGT"
  python add_arxiv.py --zotero my_zotero_export.json --domain 3d-spatial
"""

from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent
DATA_DIR = ROOT / "data"
TAXONOMY_PATH = DATA_DIR / "taxonomy.json"
CUSTOM_FILE = DATA_DIR / "custom_added.json"

ARXIV_RE = re.compile(r"(\d{4}\.\d{4,5})(?:v\d+)?")


def load_taxonomy() -> tuple[dict[str, tuple[str, str]], dict[str, list[str]]]:
    tax = json.loads(TAXONOMY_PATH.read_text(encoding="utf-8"))
    track_to_parent: dict[str, tuple[str, str]] = {}
    domain_to_tracks: dict[str, list[str]] = {}
    for p in tax["pillars"]:
        for d in p["domains"]:
            domain_to_tracks[d["id"]] = [t["id"] for t in d["tracks"]]
            for t in d["tracks"]:
                track_to_parent[t["id"]] = (p["id"], d["id"])
    return track_to_parent, domain_to_tracks


def load_existing_keys() -> tuple[set[str], set[str], set[str]]:
    ids, urls, titles = set(), set(), set()
    for p in DATA_DIR.glob("*.json"):
        if p.name == "taxonomy.json":
            continue
        for item in json.loads(p.read_text(encoding="utf-8")):
            ids.add(item["id"])
            urls.add(item["url"].strip().rstrip("/"))
            titles.add(item["title"].strip().lower())
    return ids, urls, titles


def slugify(text: str, year: int) -> str:
    slug = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    parts = [p for p in slug.split("-") if p][:4]
    return f"{'-'.join(parts) or 'paper'}-{year}"


def fetch_arxiv(arxiv_ref: str) -> dict[str, Any]:
    m = ARXIV_RE.search(arxiv_ref)
    if not m:
        raise SystemExit(f"[ERROR] Could not extract arXiv ID from: {arxiv_ref}")
    aid = m.group(1)
    api_url = f"https://export.arxiv.org/api/query?id_list={aid}"
    req = urllib.request.Request(api_url, headers={"User-Agent": "ResearchAtlasIngest/1.0"})
    with urllib.request.urlopen(req, timeout=20) as resp:
        xml_data = resp.read()

    ns = {"atom": "http://www.w3.org/2005/Atom"}
    root = ET.fromstring(xml_data)
    entry = root.find("atom:entry", ns)
    if entry is None:
        raise SystemExit(f"[ERROR] No arXiv entry returned for {aid}")

    title = re.sub(r"\s+", " ", (entry.findtext("atom:title", "", ns) or "")).strip()
    summary = re.sub(r"\s+", " ", (entry.findtext("atom:summary", "", ns) or "")).strip()
    published = (entry.findtext("atom:published", "", ns) or "2026-01-01")[:10]
    year = max(2012, min(2026, int(published[:4])))
    month = max(1, min(12, int(published[5:7])))

    author_els = entry.findall("atom:author/atom:name", ns)
    authors_list = [a.text.strip() for a in author_els if a.text and a.text.strip()]
    if len(authors_list) > 3:
        authors = ", ".join(authors_list[:3]) + ", et al."
    else:
        authors = ", ".join(authors_list) or "arXiv Authors"

    return {
        "arxiv_id": aid,
        "title": title,
        "authors": authors,
        "year": year,
        "month": month,
        "summary_raw": summary,
        "url": f"https://arxiv.org/abs/{aid}",
    }


def make_short_label(title: str, custom_label: str | None) -> str:
    if custom_label:
        return custom_label.strip()
    if ":" in title:
        prefix = title.split(":", 1)[0].strip()
        if 2 <= len(prefix) <= 18:
            return prefix
    words = title.split()
    return " ".join(words[:2])[:18]


def append_papers(new_entries: list[dict[str, Any]], rebuild: bool) -> None:
    if not new_entries:
        print("No new papers to add.")
        return
    existing = json.loads(CUSTOM_FILE.read_text(encoding="utf-8")) if CUSTOM_FILE.exists() else []
    existing.extend(new_entries)
    CUSTOM_FILE.write_text(json.dumps(existing, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Appended {len(new_entries)} paper(s) to {CUSTOM_FILE.name} (total custom: {len(existing)}).")
    if rebuild:
        subprocess.run([sys.executable, str(ROOT / "build.py"), "--strict"], check=True)


def main() -> int:
    track_to_parent, domain_to_tracks = load_taxonomy()
    parser = argparse.ArgumentParser(description="Add arXiv or Zotero papers into Research Atlas and rebuild index.html.")
    parser.add_argument("arxiv", nargs="*", help="One or more arXiv IDs or URLs (e.g. 2604.15483)")
    parser.add_argument("--zotero", type=Path, help="Import from a Zotero CSL-JSON export file")
    parser.add_argument("--domain", default="llm", choices=sorted(domain_to_tracks.keys()), help="Target domain ID")
    parser.add_argument("--track", help="Target track ID (defaults to first track of --domain)")
    parser.add_argument("--tier", type=int, default=2, choices=[1, 2, 3], help="Importance tier (1/2/3)")
    parser.add_argument("--label", help="Custom compact chip shortLabel (single arXiv mode)")
    parser.add_argument("--title-zh", dest="title_zh", help="Custom Chinese title (single arXiv mode)")
    parser.add_argument("--org", default="Research Lab", help="Organization name")
    parser.add_argument("--venue", help="Venue string (defaults to arXiv YYYY)")
    parser.add_argument("--award", help="Optional verified award text")
    parser.add_argument("--parents", default="", help="Comma-separated parent paper IDs")
    parser.add_argument("--tags", default="", help="Comma-separated tags")
    parser.add_argument("--no-build", action="store_true", help="Skip automatic build.py --strict")
    args = parser.parse_args()

    track_id = args.track or domain_to_tracks[args.domain][0]
    if track_id not in track_to_parent:
        raise SystemExit(f"[ERROR] Unknown track '{track_id}'. Valid for {args.domain}: {domain_to_tracks[args.domain]}")
    pillar_id, domain_id = track_to_parent[track_id]

    existing_ids, existing_urls, existing_titles = load_existing_keys()
    parent_ids = [p.strip() for p in args.parents.split(",") if p.strip() and p.strip() in existing_ids]
    tags = [t.strip() for t in args.tags.split(",") if t.strip()] or [domain_id, f"{args.domain}"]
    to_add: list[dict[str, Any]] = []

    for ref in args.arxiv:
        meta = fetch_arxiv(ref)
        if meta["url"] in existing_urls or meta["title"].lower() in existing_titles:
            print(f"[SKIP] Already in dataset: {meta['title']}")
            continue
        short_lbl = make_short_label(meta["title"], args.label if len(args.arxiv) == 1 else None)
        pid = slugify(short_lbl, meta["year"])
        while pid in existing_ids:
            pid += "-x"
        existing_ids.add(pid)
        existing_urls.add(meta["url"])
        existing_titles.add(meta["title"].lower())

        entry: dict[str, Any] = {
            "id": pid,
            "title": meta["title"],
            "titleZh": (args.title_zh if len(args.arxiv) == 1 and args.title_zh else f"{short_lbl}：{meta['title'][:40]}"),
            "shortLabel": short_lbl,
            "year": meta["year"],
            "month": meta["month"],
            "pillar": pillar_id,
            "domain": domain_id,
            "track": track_id,
            "tier": args.tier,
            "authors": meta["authors"],
            "org": args.org,
            "venue": args.venue or f"arXiv {meta['year']}",
            "summary": meta["summary_raw"][:220].rstrip() + ("…" if len(meta["summary_raw"]) > 220 else ""),
            "impact": f"收录于 {domain_id} 领域的重要前沿工作",
            "tags": tags,
            "url": meta["url"],
            "links": [{"label": "arXiv 原文", "url": meta["url"], "type": "paper"}],
            "parents": parent_ids,
        }
        if args.award:
            entry["award"] = args.award
        to_add.append(entry)
        print(f"[ADD] {pid} ({meta['year']}-{meta['month']:02d}) -> {meta['title']}")

    if args.zotero:
        zitems = json.loads(args.zotero.read_text(encoding="utf-8"))
        if not isinstance(zitems, list):
            raise SystemExit("[ERROR] Zotero CSL-JSON file must contain a JSON array.")
        for z in zitems:
            title = str(z.get("title", "")).strip()
            url = str(z.get("URL", "") or (f"https://doi.org/{z['DOI']}" if z.get("DOI") else "")).strip()
            if not title or not url.startswith("https://"):
                continue
            if url.rstrip("/") in existing_urls or title.lower() in existing_titles:
                continue
            dp = (z.get("issued", {}).get("date-parts") or [[2026, 1]])[0]
            year = max(2012, min(2026, int(dp[0])))
            month = max(1, min(12, int(dp[1]) if len(dp) > 1 else 6))
            auths = [f"{a.get('given', '')} {a.get('family', '')}".strip() for a in z.get("author", []) if isinstance(a, dict)]
            authors = (", ".join(auths[:3]) + (", et al." if len(auths) > 3 else "")) or "Authors"
            short_lbl = make_short_label(title, None)
            pid = slugify(short_lbl, year)
            while pid in existing_ids:
                pid += "-z"
            existing_ids.add(pid)
            existing_urls.add(url.rstrip("/"))
            existing_titles.add(title.lower())
            abstract = str(z.get("abstract", "")).strip() or title
            to_add.append({
                "id": pid,
                "title": title,
                "titleZh": f"{short_lbl}：{title[:40]}",
                "shortLabel": short_lbl,
                "year": year,
                "month": month,
                "pillar": pillar_id,
                "domain": domain_id,
                "track": track_id,
                "tier": args.tier,
                "authors": authors,
                "org": args.org,
                "venue": str(z.get("container-title", "") or f"{year}"),
                "summary": abstract[:220],
                "impact": f"从 Zotero 导入至 {domain_id} 的研读文献",
                "tags": tags,
                "url": url,
                "links": [{"label": "论文原文", "url": url, "type": "paper"}],
                "parents": parent_ids,
            })
            print(f"[ZOTERO ADD] {pid} -> {title}")

    append_papers(to_add, rebuild=not args.no_build)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
