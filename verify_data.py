#!/usr/bin/env python3
"""Validate all paper datasets against SCHEMA.md, verify DAG & URLs."""
import json
import sys
import urllib.request
import urllib.error
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DATA_DIR = ROOT / "data"
FILES = ["ai_core.json", "ai_frontier.json", "frontier_science.json"]

REQUIRED = [
    "id", "title", "titleZh", "shortLabel", "year", "month",
    "pillar", "domain", "track", "tier", "authors", "org",
    "venue", "summary", "impact", "tags", "url", "links", "parents"
]

def load_all():
    tax = json.loads((DATA_DIR / "taxonomy.json").read_text(encoding="utf-8"))
    valid_tracks = {}
    for p in tax["pillars"]:
        for d in p["domains"]:
            for t in d["tracks"]:
                valid_tracks[t["id"]] = (p["id"], d["id"])
    papers = []
    for path in sorted(DATA_DIR.glob("*.json")):
        if path.name == "taxonomy.json":
            continue
        arr = json.loads(path.read_text(encoding="utf-8"))
        for item in arr:
            item["_source"] = path.name
            papers.append(item)
    return tax, valid_tracks, papers

def validate_schema(valid_tracks, papers):
    errors = []
    by_id = {}
    track_counts = {t: 0 for t in valid_tracks}
    tier_counts = {1: 0, 2: 0, 3: 0}

    for p in papers:
        pid = p.get("id", "<missing>")
        if pid in by_id:
            errors.append(f"Duplicate ID: {pid}")
        by_id[pid] = p

        for k in REQUIRED:
            if k not in p or p[k] is None or (isinstance(p[k], str) and not p[k].strip()):
                errors.append(f"{pid}: missing/empty field '{k}'")

        t = p.get("track")
        if t not in valid_tracks:
            errors.append(f"{pid}: invalid track '{t}'")
        else:
            exp_p, exp_d = valid_tracks[t]
            if p.get("pillar") != exp_p or p.get("domain") != exp_d:
                errors.append(f"{pid}: pillar/domain mismatch for track {t}")
            track_counts[t] += 1

        if not (2012 <= p.get("year", 0) <= 2026):
            errors.append(f"{pid}: invalid year {p.get('year')}")
        if not (1 <= p.get("month", 0) <= 12):
            errors.append(f"{pid}: invalid month {p.get('month')}")
        if p.get("tier") not in (1, 2, 3):
            errors.append(f"{pid}: invalid tier {p.get('tier')}")
        else:
            tier_counts[p["tier"]] += 1

        if not str(p.get("url", "")).startswith("https://"):
            errors.append(f"{pid}: url must start with https:// -> {p.get('url')}")
        if not isinstance(p.get("links"), list) or len(p["links"]) < 1:
            errors.append(f"{pid}: links must be non-empty list")
        else:
            for lk in p["links"]:
                if not str(lk.get("url", "")).startswith("https://"):
                    errors.append(f"{pid}: link url invalid -> {lk}")

    # Check parents and chronology
    cross_domain_edges = 0
    total_edges = 0
    for p in papers:
        pid = p["id"]
        pdate = p["year"] * 12 + p["month"]
        for par in p.get("parents", []):
            total_edges += 1
            if par not in by_id:
                errors.append(f"{pid}: dangling parent '{par}'")
            else:
                par_obj = by_id[par]
                par_date = par_obj["year"] * 12 + par_obj["month"]
                if par_date > pdate:
                    errors.append(f"{pid} ({p['year']}-{p['month']}) has later parent {par} ({par_obj['year']}-{par_obj['month']})")
                if par_obj["domain"] != p["domain"]:
                    cross_domain_edges += 1

    print(f"Total papers: {len(papers)}")
    print(f"Tier distribution: L1={tier_counts[1]} ({tier_counts[1]/len(papers):.1%}), L2={tier_counts[2]} ({tier_counts[2]/len(papers):.1%}), L3={tier_counts[3]} ({tier_counts[3]/len(papers):.1%})")
    print(f"Total lineage edges: {total_edges} (cross-domain: {cross_domain_edges})")
    empty_tracks = [t for t, c in track_counts.items() if c == 0]
    if empty_tracks:
        errors.append(f"Empty tracks: {empty_tracks}")
    print("Per-track counts:", track_counts)
    return errors, by_id

def check_url(url):
    headers = {
        "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    }
    for method in ("HEAD", "GET"):
        req = urllib.request.Request(url, headers=headers, method=method)
        try:
            with urllib.request.urlopen(req, timeout=12) as resp:
                return url, resp.status, None
        except urllib.error.HTTPError as e:
            if e.code in (403, 405, 429) and method == "HEAD":
                continue
            return url, e.code, str(e)
        except Exception as e:
            if method == "HEAD":
                continue
            return url, 0, str(e)
    return url, 0, "failed"

def main():
    tax, valid_tracks, papers = load_all()
    errors, by_id = validate_schema(valid_tracks, papers)
    if errors:
        print("\nSCHEMA ERRORS:")
        for e in errors:
            print(" -", e)
    else:
        print("\nSchema & DAG validation PASSED with 0 errors!")

    if "--links" in sys.argv:
        urls = {}
        for p in papers:
            urls.setdefault(p["url"], []).append(p["id"])
            for lk in p["links"]:
                urls.setdefault(lk["url"], []).append(p["id"])
        print(f"\nChecking {len(urls)} unique URLs...")
        bad = []
        blocked_403 = []
        ok = 0
        with ThreadPoolExecutor(max_workers=16) as ex:
            futs = [ex.submit(check_url, u) for u in urls]
            for fut in as_completed(futs):
                u, code, err = fut.result()
                if 200 <= code < 400:
                    ok += 1
                elif code in (403, 429, 418, 401):
                    blocked_403.append((code, u, urls[u]))
                else:
                    bad.append((code, u, urls[u], err))
        print(f"URLs OK (2xx/3xx): {ok}")
        print(f"URLs bot-gated (403/429): {len(blocked_403)}")
        print(f"URLs FAILED (404/5xx/conn): {len(bad)}")
        for item in bad:
            print("  BAD:", item)
        if "--show-403" in sys.argv:
            for item in blocked_403:
                print("  403:", item)

if __name__ == "__main__":
    main()
