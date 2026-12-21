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
    <img src="https://img.shields.io/badge/Papers-700_Verified-0F766E?style=for-the-badge" alt="700 Papers" />
    <img src="https://img.shields.io/badge/Lineage-1149_Edges-6D28D9?style=for-the-badge" alt="1149 Lineage Edges" />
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
<summary><strong>More views: Best Paper Tracker, High-Contrast Daylight &amp; Cyber Neon / Emerald Forest Themes</strong></summary>

![Research Atlas — Best Paper Tracker](./docs/screenshots/atlas-bestpaper.png)

![Research Atlas — Reading Path](./docs/screenshots/atlas-reading-path.png)

![Research Atlas — High-Contrast Daylight](./docs/screenshots/atlas-light.png)

![Research Atlas — Cyber Neon](./docs/screenshots/atlas-neon.png)

![Research Atlas — Emerald Forest](./docs/screenshots/atlas-forest.png)

</details>

---

## Highlights

- **700 Verified Landmark Papers (`2012–2026`)**: Including **136 full-year 2026 papers**, **1149 validated DAG lineage edges** (243 cross-domain bridges), and **209 awarded entries**, delivering **zero active gaps across 2015–2026** (and **>= 2 papers/year** in every multi-venue group) across NeurIPS, ICLR, ICML, CVPR, ICCV Marr Prize, ECCV, ACL, EMNLP, MLSys, OSDI, SOSP, SIGGRAPH, RSS, CoRL, IEEE T-PAMI / JMLR / IEEE T-RO, Test-of-Time winners, and *Nature · Science · Cell* breakthroughs.
- **3 Pillars · 14 Domains · 28 Tracks**:
  1. **Foundation Models & Systems (268)**: LLMs, dLLMs & RLMs (GPT-3, SEDD, Gated Attention, LLaDA 1/2/2.1, Block Diffusion, Mercury, Ouro LoopLM, Gated DeltaNet, RLM) · Alignment, Reasoning & RL (DPO, Pluribus, Semantic Entropy, DeepSeek-R1 Nature, DeepSeekMath-V2, Aletheia, Centaur, Artificial Hivemind, Nemotron-Cascade) · Agents, Memory RL & A2A (CICERO Science, MCP, A2A, Mem0, Memory-R1, CAMG-RL) · AI Infra, Compilers & Serving (Ray, TVM, Lottery Ticket, AlphaChip, Alpa, Orca, FlashInfer, FlashAttention-4, BitDecoding-FP4, DFlash, TensorDex, OSDI, SOSP)
  2. **Vision, 3D & Embodied AI (261)**: Vision, T-PAMI & VLMs (FCN, DeepLab, SENet, HRNet, ArcFace, Taskonomy, RETFound, Prov-GigaPath, I-JEPA, LeJEPA, SigLIP 2, InternVL3, Qwen3-VL, VL-JEPA) · Generative, Video & World Models (Neural ODE, EDM, Genie ICML Best Paper, VAR, Generative Image Dynamics, V-JEPA 1/2/2.1, LeVJEPA, DINO-WM, Genie 4, Cosmos 3) · 3D Vision, Feed-Forward Geometry & SLAM (COLMAP, ORB-SLAM, VINS-Mono, RAFT, DreamFusion, 3DGS, BrickGPT ICCV Marr Prize, CUT3R, π³, VGGT, StreamVGGT, SAM 3D, VIGS-SLAM) · Embodied AI, VLA & RUA (UniAD, Swift Nature, 1000-Layer RL, π0–π0.7, GR00T 2, OpenRUA, SpecRUA, Unified-RUA, RoboJEPA, RSS, CoRL)
  3. **AI4Sci & Frontier Science (171)**: AI4Sci (AlphaFold 2/3, Halicin & De Novo Antibiotics Cell, AlphaTensor, AlphaDev, Geneformer, CHIEF, 4D Minimal Virtual Cell, BoltzGen, AlphaGenome, RFdiffusion3) · Life Sciences (SynTnpB, Prime Assembly, In-vivo CAR-T) · Quantum ($^{229}\text{Th}$ Nuclear Clocks, Dual-Rail Erasure Gates, Willow) · Nuclear Fusion & Energy (PPPL Generalized Lawson, LM26 Fusion, Molecular-Lock Perovskite, Solid-State Void Contouring) · Materials (MatterSim, MatterGen, Autonomous Perovskite Lab, Moiré $\text{MoTe}_2$ Phases) · BCI (Inner Speech Decoding, Ultrasonic Closed-Loop BCI)
- **60fps Single-Viewport Frosted Glass & 4 Curated Themes**: Canvas-measured zero-overlap / zero-truncation packing, GPU `translate3d` tooltips (`~0.01ms` mousemove), topbar 4-theme palette picker (**Deep Aurora**, **High-Contrast Daylight**, **Cyber Neon**, and **Emerald Forest**), and progressive nonlinear time scale with clickable year zoom.
- **Built for Researchers**: Interactive **Best Paper Tracker (`B` shortcut / `🏅 榜单`)** featuring a complete **zero-gap `2015–2026` Venue × Award-Year coverage matrix** (`200` academic awards / `178` strict Best & Outstanding Papers / biennial & non-awarded editions marked cleanly as `—`), live reading progress tracking, and one-click timeline jump; plus 16 Curated Reading Paths (with `1→N` badges + `← / →` stepping), global `Ctrl+K` cross-pillar search, one-click BibTeX & Markdown export, offline **2× Retina PNG** export (theme-matched), and CLI ingestion via `add_arxiv.py` (arXiv API + Zotero CSL-JSON).
- **Zero Dependencies & Offline PWA**: Compiles via Python stdlib into an ~1.0 MB standalone `index.html` + `dist/` PWA bundle, auto-validated and deployed on every push via GitHub Actions.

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
