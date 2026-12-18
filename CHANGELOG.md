# Changelog

All notable changes to **Research Atlas (前沿科研演进图谱)** are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/).

## [1.1.0] - 2026-12-18

### Added
- **21 Verified JEPA / VLM / RUA Landmark Papers** (`data/exp_2026_jepa_rua_vlm.json`), expanding the atlas to **492 verified papers** (**117 in 2026**) and **859 DAG lineage edges**:
  - **JEPA Family (2023–2026)**: `I-JEPA`, `V-JEPA`, `DINO-WM`, `LLM-JEPA` (ICLR 2026), `LeJEPA` (SIGReg), `VL-JEPA` (ICLR 2026), `V-JEPA 2.1`, `Reconstruction or Semantics?` (NeurIPS 2026), `LeVLJEPA`, `LeVJEPA`, `DeepJEPA`, `RoboJEPA`, `VLA-JEPA`, and `JEPA-WAM`.
  - **RUA (Robot-Use Agents) & CoRL 2026**: `OpenRUA`, `Democratizing Robot-Use Agents`, `SpecRUA`, `Unified-RUA`, and `ECoMEM` (CoRL 2026 RoboMem Best Paper).
  - **VLM Foundations**: `SigLIP 2` and `InternVL3`.
- **2 New Featured Reading Paths** pinned with `2026 热点` badges (now **10 curated paths** total): *JEPA 潜空间预测与世界模型主线* and *VLM → VLA → RUA 机器人代理主线*.

### Changed
- Updated domain & track taxonomy labels in `data/taxonomy.json` so **VLM / VL-JEPA / JEPA 潜空间 / RUA 机器人代理 / LLM-JEPA** appear directly on the main timeline swimlane rails.
- Upgraded `V-JEPA 2` to L1 milestone tier and linked its direct lineage parents (`V-JEPA`, `DINO-WM`).

## [1.0.0] - 2026-12-11

### Added
- **3-Pillar, 14-Domain, 28-Track Research Atlas (`2012–2026`)** covering **471 verified landmark papers** (including 104 full-year 2026 breakthroughs across Jan–Dec 2026) and **815 DAG lineage edges**.
- **Single-Viewport `100vh` High-Density Frosted-Glass UI** with **Dark Aurora Glass** (default) and **Light Liquid Glass** one-click theme toggle.
- **Progressive Nonlinear "Intelligence Explosion" Time Scale** with clickable ruler year quick-focus (e.g. clicking `2026` expands `2025–2026` with monthly/quarterly ticks).
- **8 Curated Reading Paths** (`1→N` numbered badges, golden sequential arrows, bottom stepper bar, read progress tracking, and `← / →` keyboard stepping) plus **Cross-Pillar Lineage Bridges**.
- **Global `Ctrl+K` / `/` Cross-Pillar Instant Search** with keyboard navigation (`↑ / ↓ / Enter`) and clickable institution (`org`) & venue filters in the detail drawer.
- **Academic Export & Sharing**: one-click **Copy BibTeX**, **Copy Markdown Card**, and zero-dependency offline **2× Retina PNG** canvas export.
- **CLI Ingestion Tool (`add_arxiv.py`)**: fetch paper metadata directly from arXiv IDs/URLs or import Zotero CSL-JSON libraries and auto-rebuild.
- **PWA & Automated CI/CD**: offline-capable `manifest.webmanifest` + build-hashed network-first `sw.js`, `--dist` static packager, and GitHub Actions auto-validation & GitHub Pages deployment.

### Performance
- Eliminated full-viewport CSS blur orbs and nested `backdrop-filter` stacks in favor of pre-feathered radial gradients and single-layer floating glass surfaces.
- Replaced per-pixel hover `innerHTML` reflows with `requestAnimationFrame` + GPU `translate3d` positioning (`~0.01ms` average `mousemove`), O(|focused|) chip class updates, and Canvas-measured zero-truncation/zero-overlap chip packing.
