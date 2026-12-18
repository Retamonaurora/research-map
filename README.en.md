<div align="center">
  <img src="assets/logos/logo-1.svg" alt="Research Atlas Logo" width="84" height="84" />
  <h1>Research Atlas (2012–2026)</h1>
  <p><strong>Zero-dependency, single-viewport <code>100vh</code> frosted-glass interactive knowledge map of landmark AI &amp; frontier science papers</strong></p>
  <p>
    <a href="https://retamonaurora.github.io/research-map/">
      <img src="https://img.shields.io/badge/Live_Demo-Open_Atlas-1D4ED8?style=for-the-badge" alt="Live Demo" />
    </a>
    <a href="https://github.com/Retamonaurora/research-map/actions/workflows/deploy.yml">
      <img src="https://img.shields.io/github/actions/workflow/status/Retamonaurora/research-map/deploy.yml?branch=main&style=for-the-badge&label=CI%2FCD" alt="CI/CD Status" />
    </a>
    <img src="https://img.shields.io/badge/Papers-492_Verified-0F766E?style=for-the-badge" alt="492 Papers" />
    <img src="https://img.shields.io/badge/Lineage-859_Edges-6D28D9?style=for-the-badge" alt="859 Lineage Edges" />
    <a href="./LICENSE">
      <img src="https://img.shields.io/badge/License-MIT-334155?style=for-the-badge" alt="MIT License" />
    </a>
  </p>
  <p>
    <a href="./README.md">简体中文</a> · <strong>English</strong> · <a href="https://retamonaurora.github.io/research-map/">🌐 Live Atlas</a> · <a href="./CONTRIBUTING.md">🤝 Contributing</a> · <a href="./SCHEMA.md">📐 Schema</a>
  </p>
</div>

---

## Preview

![Research Atlas — Dark Aurora Glass](./docs/screenshots/atlas-dark.png)

<details>
<summary><strong>More views: Curated Reading Paths &amp; Light Liquid Glass Theme</strong></summary>

![Research Atlas — Reading Path](./docs/screenshots/atlas-reading-path.png)

![Research Atlas — Light Liquid Glass](./docs/screenshots/atlas-light.png)

</details>

---

## Highlights

- **492 Verified Landmark Papers (`2012–2026`)**: Including **117 full-year 2026 papers** and **859 validated DAG lineage edges** (151 cross-domain bridges), spanning Best Papers, Test-of-Time winners, 2026 VLM/JEPA/RUA breakthroughs, and Nobel-level milestones.
- **3 Pillars · 14 Domains · 28 Tracks**:
  1. **Foundation Models & Systems (161)**: LLM Architecture & Scaling (incl. LLM-JEPA) · Alignment, Reasoning & RL · AI Agents & Autonomous Systems · AI Infra, Training & Serving
  2. **Vision, 3D & Embodied AI (182)**: Vision, VLMs & VL-JEPA (I-JEPA / LeJEPA / SigLIP 2 / InternVL3 / Qwen3-VL / VL-JEPA) · Generative, Video & JEPA World Models (V-JEPA 1/2/2.1 / LeVJEPA / DINO-WM / Genie 4 / Cosmos 3) · 3D Vision, Neural Rendering & SLAM (COLMAP / ORB-SLAM / NeRF / 3DGS / VGGT) · Embodied AI, VLA & Robot-Use Agents (π0–π0.7 / GR00T 2 / OpenRUA / SpecRUA / Unified-RUA / RoboJEPA)
  3. **AI4Sci & Frontier Science (149)**: AI for Science · Life Sciences & Biomedicine · Quantum Computing · Nuclear Fusion & Clean Energy · Advanced Materials · Brain-Computer Interfaces
- **60fps Single-Viewport Frosted Glass**: Canvas-measured zero-overlap / zero-truncation packing, GPU `translate3d` tooltips (`~0.01ms` mousemove), Dark Aurora & Light Liquid Glass themes, progressive nonlinear time scale with clickable year zoom.
- **Built for Researchers**: 10 Curated Reading Paths (featuring dedicated **JEPA World Models** & **VLM → VLA → RUA** paths with `1→N` badges + `← / →` stepping), global `Ctrl+K` cross-pillar search, one-click BibTeX & Markdown export, offline **2× Retina PNG** export, and CLI ingestion via `add_arxiv.py` (arXiv API + Zotero CSL-JSON).
- **Zero Dependencies & Offline PWA**: Compiles via Python stdlib into a ~706 KB standalone `index.html` + `dist/` PWA bundle, auto-validated and deployed on every push via GitHub Actions.

---

## Quick Start

```bash
git clone https://github.com/Retamonaurora/research-map.git
cd research-map

# Strict schema/DAG validation + build standalone index.html & dist/ PWA bundle
python3 build.py --strict --dist dist

# Verify dataset integrity (add --links to probe all external URLs)
python3 verify_data.py

# Add a paper from arXiv or import Zotero CSL-JSON
python3 add_arxiv.py 2412.19437
python3 add_arxiv.py --zotero library.json
```

Serve locally with `python3 -m http.server 8080 --directory dist`, or double-click `index.html` directly for offline use.

---

## Contributing & License

See [CONTRIBUTING.md](./CONTRIBUTING.md) and [SCHEMA.md](./SCHEMA.md) for paper curation rules and PR checks. Released under the [MIT License](./LICENSE).
