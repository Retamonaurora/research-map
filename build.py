#!/usr/bin/env python3
"""
Build pipeline for the Research Timeline (前沿科研演进图谱).

Reads data/taxonomy.json and paper JSON arrays (data/ai_core.json,
data/ai_frontier.json, data/frontier_science.json — or any other data/*.json
except taxonomy.json — or src/sample_fixture.json when --sample is passed),
validates against SCHEMA.md, writes merged papers-data.json, and embeds
taxonomy + papers + CSS + JS into a single zero-dependency offline index.html.
"""

from __future__ import annotations

import argparse
import datetime
import hashlib
import json
import re
import shutil
import sys
from collections import Counter, defaultdict
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent
DATA_DIR = ROOT_DIR / "data"
SRC_DIR = ROOT_DIR / "src"

TAXONOMY_PATH = DATA_DIR / "taxonomy.json"
SAMPLE_PATH = SRC_DIR / "sample_fixture.json"
TEMPLATE_PATH = SRC_DIR / "template.html"
CSS_PATH = SRC_DIR / "styles.css"
JS_PATH = SRC_DIR / "app.js"

ID_PATTERN = re.compile(r"^[a-z0-9-]+$")
ALLOWED_LINK_TYPES = {"paper", "code", "project", "venue"}
REQUIRED_FIELDS = [
    "id",
    "title",
    "titleZh",
    "shortLabel",
    "year",
    "month",
    "pillar",
    "domain",
    "track",
    "tier",
    "authors",
    "org",
    "venue",
    "summary",
    "impact",
    "tags",
    "url",
    "links",
    "parents",
]


def load_json(path: Path) -> Any:
    try:
        with path.open("r", encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        raise SystemExit(f"[ERROR] File not found: {path}")
    except json.JSONDecodeError as exc:
        raise SystemExit(f"[ERROR] Invalid JSON in {path}: {exc}")


def build_taxonomy_index(taxonomy: dict[str, Any]) -> tuple[set[str], dict[str, str], dict[str, tuple[str, str]]]:
    pillars = set()
    domain_to_pillar: dict[str, str] = {}
    track_to_hierarchy: dict[str, tuple[str, str]] = {}

    for pillar in taxonomy.get("pillars", []):
        p_id = pillar["id"]
        pillars.add(p_id)
        for domain in pillar.get("domains", []):
            d_id = domain["id"]
            domain_to_pillar[d_id] = p_id
            for track in domain.get("tracks", []):
                t_id = track["id"]
                track_to_hierarchy[t_id] = (p_id, d_id)

    return pillars, domain_to_pillar, track_to_hierarchy


def discover_data_files(use_sample: bool) -> list[Path]:
    if use_sample:
        return [SAMPLE_PATH]

    preferred_order = [
        DATA_DIR / "base_papers.json",
        DATA_DIR / "exp_tab1_llm_reasoning.json",
        DATA_DIR / "exp_tab1_agents_infra.json",
        DATA_DIR / "exp_tab2_vision_gen.json",
        DATA_DIR / "exp_tab2_3d_embodied.json",
        DATA_DIR / "exp_tab3_science.json",
    ]
    files: list[Path] = []
    seen: set[Path] = set()
    for p in preferred_order:
        if p.exists():
            files.append(p)
            seen.add(p.resolve())

    # Include any extra data/*.json paper arrays (excluding taxonomy.json)
    for p in sorted(DATA_DIR.glob("*.json")):
        if p.name == "taxonomy.json":
            continue
        if p.resolve() not in seen:
            files.append(p)
            seen.add(p.resolve())

    if not files:
        raise SystemExit(
            "[ERROR] No paper data files found in data/ (expected ai_core.json, ai_frontier.json, frontier_science.json). "
            "Pass --sample to build using src/sample_fixture.json."
        )
    return files


def validate_papers(
    papers_with_source: list[tuple[str, dict[str, Any]]],
    taxonomy: dict[str, Any],
) -> tuple[list[str], list[str]]:
    errors: list[str] = []
    warnings: list[str] = []

    pillars, domain_to_pillar, track_to_hierarchy = build_taxonomy_index(taxonomy)
    seen_ids: dict[str, str] = {}

    for idx, (source_name, paper) in enumerate(papers_with_source):
        if not isinstance(paper, dict):
            errors.append(f"[{source_name}#{idx}] Entry must be a JSON object.")
            continue

        pid = paper.get("id", f"<missing-id-{idx}>")
        ctx = f"[{source_name} | {pid}]"

        for field in REQUIRED_FIELDS:
            if field not in paper:
                errors.append(f"{ctx} Missing required field '{field}'.")

        if isinstance(paper.get("id"), str):
            if not ID_PATTERN.match(paper["id"]):
                errors.append(f"{ctx} Invalid id format (must match ^[a-z0-9-]+$).")
            elif paper["id"] in seen_ids:
                errors.append(f"{ctx} Duplicate id (already defined in {seen_ids[paper['id']]}).")
            else:
                seen_ids[paper["id"]] = source_name
        else:
            errors.append(f"{ctx} Field 'id' must be a string.")

        for str_field in ("title", "titleZh", "shortLabel", "authors", "org", "venue", "summary", "impact"):
            val = paper.get(str_field)
            if not isinstance(val, str) or not val.strip():
                errors.append(f"{ctx} Field '{str_field}' must be a non-empty string.")

        year = paper.get("year")
        if not isinstance(year, int) or isinstance(year, bool) or not (2012 <= year <= 2026):
            errors.append(f"{ctx} Field 'year' must be an integer between 2012 and 2026 (got {year!r}).")

        month = paper.get("month")
        if not isinstance(month, int) or isinstance(month, bool) or not (1 <= month <= 12):
            errors.append(f"{ctx} Field 'month' must be an integer between 1 and 12 (got {month!r}).")

        tier = paper.get("tier")
        if not isinstance(tier, int) or isinstance(tier, bool) or tier not in (1, 2, 3):
            errors.append(f"{ctx} Field 'tier' must be 1, 2, or 3 (got {tier!r}).")

        p_val = paper.get("pillar")
        d_val = paper.get("domain")
        t_val = paper.get("track")
        if p_val not in pillars:
            errors.append(f"{ctx} Invalid pillar '{p_val}'.")
        if d_val not in domain_to_pillar:
            errors.append(f"{ctx} Invalid domain '{d_val}'.")
        elif p_val in pillars and domain_to_pillar[d_val] != p_val:
            errors.append(f"{ctx} Domain '{d_val}' belongs to pillar '{domain_to_pillar[d_val]}', not '{p_val}'.")
        if t_val not in track_to_hierarchy:
            errors.append(f"{ctx} Invalid track '{t_val}'.")
        else:
            exp_p, exp_d = track_to_hierarchy[t_val]
            if exp_p != p_val or exp_d != d_val:
                errors.append(
                    f"{ctx} Track '{t_val}' belongs to ({exp_p} / {exp_d}), not ({p_val} / {d_val})."
                )

        url = paper.get("url")
        if not isinstance(url, str) or not url.startswith("https://"):
            errors.append(f"{ctx} Field 'url' must start with 'https://' (got {url!r}).")

        links = paper.get("links")
        if not isinstance(links, list) or len(links) == 0:
            errors.append(f"{ctx} Field 'links' must be a non-empty list.")
        else:
            for l_idx, link in enumerate(links):
                if not isinstance(link, dict):
                    errors.append(f"{ctx} links[{l_idx}] must be an object.")
                    continue
                l_url = link.get("url")
                l_label = link.get("label")
                l_type = link.get("type")
                if not isinstance(l_label, str) or not l_label.strip():
                    errors.append(f"{ctx} links[{l_idx}].label must be non-empty.")
                if not isinstance(l_url, str) or not l_url.startswith("https://"):
                    errors.append(f"{ctx} links[{l_idx}].url must start with 'https://'.")
                if l_type not in ALLOWED_LINK_TYPES:
                    errors.append(f"{ctx} links[{l_idx}].type '{l_type}' not in {sorted(ALLOWED_LINK_TYPES)}.")

        tags = paper.get("tags")
        if not isinstance(tags, list) or not all(isinstance(t, str) and t.strip() for t in tags):
            errors.append(f"{ctx} Field 'tags' must be a list of non-empty strings.")

        parents = paper.get("parents")
        if not isinstance(parents, list) or not all(isinstance(p, str) for p in parents):
            errors.append(f"{ctx} Field 'parents' must be a list of strings.")

    # Second pass: check parent links & cycles/dangling IDs
    all_ids = set(seen_ids.keys())
    for source_name, paper in papers_with_source:
        if not isinstance(paper, dict):
            continue
        pid = paper.get("id", "")
        parents = paper.get("parents", [])
        if not isinstance(parents, list):
            continue
        for parent_id in parents:
            if parent_id == pid:
                errors.append(f"[{source_name} | {pid}] Self-referential parent '{parent_id}'.")
            elif parent_id not in all_ids:
                warnings.append(f"[{source_name} | {pid}] Dangling parent reference '{parent_id}'.")

    return errors, warnings


def safe_inline_json(obj: Any) -> str:
    raw = json.dumps(obj, ensure_ascii=False, separators=(",", ":"))
    # Prevent </script> or HTML comment sequences inside <script type="application/json">
    raw = raw.replace("</", "<\\/").replace("<!--", "\\u003c!--")
    raw = raw.replace("\u2028", "\\u2028").replace("\u2029", "\\u2029")
    return raw


def print_summary(
    papers: list[dict[str, Any]],
    taxonomy: dict[str, Any],
    data_files: list[Path],
    html_path: Path,
    json_path: Path,
    warnings: list[str],
) -> None:
    total = len(papers)
    by_pillar = Counter(p["pillar"] for p in papers)
    by_tier = Counter(p["tier"] for p in papers)
    by_track = Counter(p["track"] for p in papers)
    all_ids = {p["id"] for p in papers}
    valid_edges = sum(
        1 for p in papers for parent_id in p.get("parents", []) if parent_id in all_ids
    )

    all_tracks = [
        t["id"]
        for pillar in taxonomy["pillars"]
        for domain in pillar["domains"]
        for t in domain["tracks"]
    ]
    empty_tracks = [tid for tid in all_tracks if by_track[tid] == 0]

    print("=" * 64)
    print("Research Timeline Build Summary")
    print("=" * 64)
    print(f"Sources      : {', '.join(f.name for f in data_files)}")
    print(f"Total papers : {total}")
    pillar_summary = ", ".join(
        f"{p['id']}={by_pillar[p['id']]}" for p in taxonomy.get("pillars", [])
    )
    print(f"By pillar    : {pillar_summary}")
    if total:
        print(
            f"By tier      : "
            f"L1={by_tier[1]} ({by_tier[1]/total*100:.1f}%), "
            f"L2={by_tier[2]} ({by_tier[2]/total*100:.1f}%), "
            f"L3={by_tier[3]} ({by_tier[3]/total*100:.1f}%)"
        )
    print(f"Lineage edges: {valid_edges} valid parent->child links")
    print(f"Track cover  : {len(all_tracks) - len(empty_tracks)}/{len(all_tracks)} tracks populated")
    if empty_tracks:
        print(f"Empty tracks : {', '.join(empty_tracks)}")
    if warnings:
        print(f"Warnings ({len(warnings)}):")
        for w in warnings:
            print(f"  - {w}")
    else:
        print("Warnings     : 0")
    print(f"Merged JSON  : {json_path} ({json_path.stat().st_size / 1024:.1f} KB)")
    print(f"Single HTML  : {html_path} ({html_path.stat().st_size / 1024:.1f} KB)")
    print("=" * 64)


def main() -> int:
    parser = argparse.ArgumentParser(description="Build self-contained Research Timeline HTML & merged JSON.")
    parser.add_argument(
        "--sample",
        action="store_true",
        help="Build using src/sample_fixture.json instead of data/*.json paper arrays.",
    )
    parser.add_argument(
        "--strict",
        action="store_true",
        help="Treat dangling parent references as fatal errors.",
    )
    parser.add_argument(
        "--output-html",
        type=Path,
        default=ROOT_DIR / "index.html",
        help="Output path for standalone HTML (default: index.html).",
    )
    parser.add_argument(
        "--output-json",
        type=Path,
        default=ROOT_DIR / "papers-data.json",
        help="Output path for merged JSON dataset (default: papers-data.json).",
    )
    parser.add_argument(
        "--dist",
        type=Path,
        default=None,
        help="Optional static deploy directory (e.g. dist) populated with index.html, PWA manifest, versioned sw.js, and icons.",
    )
    args = parser.parse_args()

    taxonomy = load_json(TAXONOMY_PATH)
    data_files = discover_data_files(args.sample)

    papers_with_source: list[tuple[str, dict[str, Any]]] = []
    for path in data_files:
        payload = load_json(path)
        if not isinstance(payload, list):
            raise SystemExit(f"[ERROR] {path} must contain a top-level JSON array of papers.")
        for item in payload:
            papers_with_source.append((path.name, item))

    errors, warnings = validate_papers(papers_with_source, taxonomy)
    if errors:
        print(f"[ERROR] Schema validation failed with {len(errors)} error(s):", file=sys.stderr)
        for err in errors:
            print(f"  - {err}", file=sys.stderr)
        return 1

    if args.strict and warnings:
        print(f"[ERROR] Strict validation failed with {len(warnings)} warning(s):", file=sys.stderr)
        for warn in warnings:
            print(f"  - {warn}", file=sys.stderr)
        return 1

    # Deterministic sort: year asc, month asc, tier asc, id asc
    papers = [p for _, p in papers_with_source]
    papers.sort(key=lambda p: (p["year"], p["month"], p["tier"], p["id"]))

    built_at = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    merged_payload = {
        "meta": {
            "title": "前沿科研演进图谱 (2012–2026)",
            "builtAt": built_at,
            "mode": "sample" if args.sample else "production",
            "paperCount": len(papers),
            "sources": [f.name for f in data_files],
        },
        "taxonomy": taxonomy,
        "papers": papers,
    }

    # Write pretty-printed papers-data.json
    args.output_json.parent.mkdir(parents=True, exist_ok=True)
    with args.output_json.open("w", encoding="utf-8") as f:
        json.dump(merged_payload, f, ensure_ascii=False, indent=2)
        f.write("\n")

    # Assemble standalone index.html
    template = TEMPLATE_PATH.read_text(encoding="utf-8")
    css = CSS_PATH.read_text(encoding="utf-8")
    js = JS_PATH.read_text(encoding="utf-8")

    # Guard against accidental </style> or </script> inside CSS/JS
    safe_css = css.replace("</style>", "<\\/style>")
    safe_js = js.replace("</script>", "<\\/script>")
    safe_data = safe_inline_json(merged_payload)

    missing_tokens = [
        tok
        for tok in ("/*__INLINE_CSS__*/", "/*__INLINE_DATA__*/", "/*__INLINE_JS__*/")
        if tok not in template
    ]
    if missing_tokens:
        raise SystemExit(f"[ERROR] template.html missing required placeholder(s): {missing_tokens}")

    html = (
        template.replace("/*__INLINE_CSS__*/", safe_css)
        .replace("/*__INLINE_DATA__*/", safe_data)
        .replace("/*__INLINE_JS__*/", safe_js)
    )

    args.output_html.parent.mkdir(parents=True, exist_ok=True)
    args.output_html.write_text(html, encoding="utf-8")

    if args.dist is not None:
        dist_dir = args.dist
        if dist_dir.exists():
            shutil.rmtree(dist_dir)
        dist_dir.mkdir(parents=True, exist_ok=True)

        shutil.copy2(args.output_html, dist_dir / "index.html")
        shutil.copy2(args.output_json, dist_dir / "papers-data.json")

        manifest_src = ROOT_DIR / "manifest.webmanifest"
        if manifest_src.exists():
            shutil.copy2(manifest_src, dist_dir / "manifest.webmanifest")

        sw_src = ROOT_DIR / "sw.js"
        if sw_src.exists():
            build_hash = hashlib.sha256(html.encode("utf-8")).hexdigest()[:10]
            sw_text = sw_src.read_text(encoding="utf-8").replace("__BUILD_VER__", build_hash)
            (dist_dir / "sw.js").write_text(sw_text, encoding="utf-8")

        icons_src = ROOT_DIR / "assets" / "icons"
        if icons_src.exists():
            shutil.copytree(icons_src, dist_dir / "assets" / "icons")

        # Disable Jekyll on GitHub Pages & disable caching on sw.js for Cloudflare Pages
        (dist_dir / ".nojekyll").write_text("", encoding="utf-8")
        (dist_dir / "_headers").write_text(
            "/sw.js\n  Cache-Control: no-cache, no-store, must-revalidate\n",
            encoding="utf-8",
        )
        print(f"Deploy bundle: {dist_dir} (ready for GitHub Pages / Cloudflare Pages / Vercel)")

    print_summary(papers, taxonomy, data_files, args.output_html, args.output_json, warnings)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
