# Changelog

All notable changes to **Research Atlas (前沿科研演进图谱)** are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/).

## [1.4.2] - 2026-12-21

### Changed & Fixed
- **True Translucent Frosted Glass + Vivid Gradients Across All 4 Themes**: Added `backdrop-filter: blur(20px) saturate(165%)` to `.workspace` over luminous multi-stop `.aurora-backdrop` gradients, lowered opaque stage/sidebar overlays (`0.22–0.56` alpha), and converted L1/L2/L3 chips into translucent frosted gradient cards so all 4 themes have unmistakable visual identity:
  - *Deep Aurora (`dark`)*: Midnight cobalt-sapphire gradient glass.
  - *Daylight (`light` — 晴昼霜雪)*: Sky-blue / lavender / mint gradient shining through milky translucent white frosted cards (`rgba(255,255,255,0.88–0.96)`) with crisp `#0B1324` typography.
  - *Cyber Neon (`neon` — 赛博霓虹)*: Synthwave violet-magenta-cyan gradient (`#2D095E → #101E66 → #59095C`) with dedicated neon domain colors (`#00F5FF`, `#FF4DB8`, `#39FF9E`, `#FFE156`).
  - *Emerald Forest (`forest` — 幽林森罗)*: Lush emerald-jade-moss gradient (`#074230 → #0C6150 → #1D5828`) with dedicated botanical domain colors (`#34D399`, `#2DD4BF`, `#FBBF24`, `#A3E635`).
- **Card Text Legibility & Background Line Declutter**: Raised minimum adaptive font size to `9.2px` at `1440×900` (`minHeight >= 13px`) by expanding horizontal nudging before vertical shrinkage, removed negative `-0.01em` letter-spacing on CJK chip labels (`letter-spacing: 0; font-weight >= 500`), softened resting `.lineage-path-base` opacity (`0.14` dark / `0.17` light) so text never fights background curves, and raised `--glass-popover` opacity (`0.96`) so dropdown text never bleeds through over dense chips.

## [1.4.1] - 2026-12-21

### Added
- **Cyber Neon (`neon`) & Emerald Forest (`forest`) Themes**: Added two signature frosted-glass themes (*赛博霓虹* with midnight obsidian + cyan/magenta rim glow, and *幽林森罗* with deep moss emerald + firefly amber highlights) alongside *Deep Aurora (`dark`)* and *Daylight (`light`)*.
- **4-Theme Palette Popover & Matching PNG Export**: Upgraded `#btn-theme-toggle` into a 4-swatch topbar popover (`#theme-popover`) for one-click theme switching, and refactored `THEME_META` / `isDarkTheme()` / `exportTimelinePng()` so domain accents, `<select>` options, and exported `2× Retina PNG` posters match every active theme.

### Changed & Fixed
- **Corner Cell & Left Sidebar Alignment (`--ruler-h: 44px`, `--sidebar-w: 214px`)**: Expanded ruler height and sidebar width cleanly, compacted `#live-count` copy (`268 篇 · 总库 700`), and positioned `.domain-focus-hint` out of flex flow (`position: absolute`) so all 4 Foundation domain titles render on a single crisp line with balanced vertical centering and `0` orphan breaks.
- **High-Contrast Daylight Theme (`[data-theme="light"]`)**: Replaced near-white low-contrast chips/borders over white stage glass with cool-slate tinted swimlanes, solid crisp white L1/L2/L3 cards, explicit slate borders (`--chip-border: rgba(15, 23, 42, 0.17)`), deepened typography & gridlines, sharpened light-mode hues in `data/taxonomy.json` (`vision-vlm`, `energy`, `materials`), and raised base lineage curve visibility (`opacity: 0.38`).

## [1.4.0] - 2026-12-21

### Added
- **Complete 2015–2026 Best Paper Coverage Matrix (`data/exp_awards_complete.json`)**: Added **113 verified Best, Outstanding, Marr Prize, Systems, Resource, Short Paper, and Best Student awards** across ML, NLP, Vision, Systems, Graphics, and Robotics, expanding the atlas to **700 verified papers** (`foundation=268`, `visual-embodied=261`, `science=171`), **1149 DAG lineage edges** (**243 cross-domain**), and **209 awarded entries** (**200** academic awards / **178** strict Best & Outstanding Papers):
  - **Zero Active Gaps (`2015–2026`)**: Filled every missing year across *NeurIPS, ICLR, ICML, CVPR, ICCV, ECCV* in both *All Academic Awards* and *Best / Outstanding Papers*.
  - **Multi-Venue Depth (`>= 2` Papers / Year)**: Every year from `2015–2026` in *ACL / EMNLP*, *MLSys / OSDI / SOSP*, and *SIGGRAPH / RSS / CoRL / IEEE T-RO* now includes at least 2 verified award-winning papers (including classics such as *CoZ*, *FSCQ*, *Tock*, *LegOS*, *Pollux*, *Kangaroo*, *SQuAD 2.0*, *MultiWOZ*, *VOLT*, *Deep Compression*, *Dueling DQN*, *PixelRNN*, *DynamicFusion*, *TossingBot*, *SinGAN*, *Giraffe*, *TARE*, *ViT-Registers*, *On-Manifold VIO*, *MuJoCo Playground*, and *Fabrica*).
- **Biennial & Non-Awarded Matrix Markers (`is-na`)**: Clearly distinguishes off-cycle biennial years (`ICCV` even years, `ECCV` odd years) and `ICLR 2020` (which did not issue Best/Outstanding Paper awards) as `—` with explanatory hover tooltips instead of empty `·` gaps.
- **Granular Award Badges**: Added explicit badge classifiers in `BP_BADGE_RULES` for *Best Systems*, *Best Short Paper*, *Best Resource*, *杰出系统论文*, *杰出演示论文*, and *杰出新方向奖*.

### Fixed
- **1280×800 Topbar & Search Responsiveness**: Refined `@media (max-width: 1360px)` topbar spacing, pill padding, and `#search-input` width/placeholder (`"检索论文 / 作者…"`), eliminating topbar overlap at `1280×800` while maintaining `100vh` zero vertical scroll and `0` pill overlaps/truncations across all 3 pillars at both `1440×900` and `1280×800`.

## [1.3.1] - 2026-12-21

### Added
- **Best Paper Tracker Dashboard (`#btn-bestpaper-board`, shortcut `B`)**: Added a wide frosted-glass tracker modal accessible right beside `🏆 获奖` in the top bar:
  - **5 Dedicated Award Category Tabs**: *All Academic Awards (87)*, *Best / Outstanding / Marr Prize (65)*, *Honorable Mention / Runner-Up / Oral (12)*, *Test of Time (10)*, and *Science Breakthroughs & Honours (9)* — cleanly separating strict Best Papers from NCS/Nobel milestones.
  - **Conference × Award-Year Matrix Heatmap (`2015–2026`)**: Interactive grid across *NeurIPS, ICLR, ICML, CVPR, ICCV, ECCV, ACL/EMNLP, MLSys/OSDI/SOSP, SIGGRAPH/RSS/CoRL/IEEE*, parsing official conference award years (so e.g. `ResNet` maps to `CVPR 2016` and `CacheBlend` maps to `EuroSys 2025`), highlighting gaps (`·`) and per-cell read completion (`🟢`), and filtering the detail table on click.
  - **Synced Progress & Cross-Pillar Locate**: Tracks per-category completion %, filters by domain / unread status / search query, syncs `✓ 已读` / `★` toggles directly with local state, and closes to locate any entry on the main timeline + open its detail drawer.

### Fixed
- **Topbar Search & Shortcut Wrapping**: Added `white-space: nowrap; flex-shrink: 0` on `.kbd-tag`, balanced flex widths and responsive `@media (max-width: 1360px)` rules so `"Ctrl K"` stays single-line, the search placeholder never clips, and topbar clusters stay collision-free at both `1440×900` and `1280×800`.
- **Ruler Year Label Consistency (`'13`)**: Adjusted early-year weight (`2012–2016: 0.54`) and tight-slot pill typography so all years `2012–2026` render uniformly in crisp 4-digit form without `'13` collision.
- **Corner Header & Sidebar Sub-Track Truncation**: Increased `--ruler-h` to `38px` for vertical breathing room in `.corner-cell`, widened `--sidebar-w` to `176px`, and refined concise sub-track labels in `data/taxonomy.json` so all 28 `.track-mini-tag` pills across all 3 pillars render with zero ellipsis truncation.

## [1.3.0] - 2026-12-21

### Added
- **56 Verified CCF-A Best Papers, AI/LLM NCS Landmarks & Top-Journal Classics** (`data/exp_awards_ncs_journals.json`), expanding the atlas to **587 verified papers** (`foundation=206`, `visual-embodied=211`, `science=170`), **1010 DAG lineage edges** (**189 cross-domain**), and **96 awarded entries**:
  - **2016–2025/2026 CCF-A Best & Outstanding Papers**:
    - *ICLR*: `Rethinking Generalization` (ICLR 2017 Best Paper), `The Lottery Ticket Hypothesis` (ICLR 2019 Best Paper), `Analytic-DPM` (ICLR 2022 Outstanding Paper), `Deep Safety Alignment` & `AlphaEdit` (ICLR 2025 Outstanding Papers).
    - *ICML*: `Influence Functions` (ICML 2017 Best Paper), `Obfuscated Gradients` (ICML 2018 Best Paper), `Challenging Disentangled Representations` (ICML 2019 Best Paper), `LLM Watermarking` (ICML 2023 Outstanding Paper), `SEDD Discrete Diffusion` (ICML 2024 Best Paper).
    - *NeurIPS*: `Neural ODEs` (NeurIPS 2018 Best Paper), `EDM` (NeurIPS 2022 Outstanding Paper), `Are Emergent Abilities a Mirage?` (NeurIPS 2023 Outstanding Paper), `Scaling Data-Constrained LLMs` (NeurIPS 2023 Outstanding Runner-Up), `VAR` (NeurIPS 2024 Best Paper), `Gated Attention`, `1000-Layer Self-Supervised RL` & `Artificial Hivemind` (NeurIPS 2025 Best Papers).
    - *CVPR / ICCV / ECCV / ACL / EMNLP / MLSys*: `Taskonomy` (CVPR 2018), `RAFT` (ECCV 2020), `CheckList` (ACL 2020), `VisProg` & `UniAD` (CVPR 2023), `Label Words are Anchors` (EMNLP 2023), `Generative Image Dynamics` (CVPR 2024), `BrickGPT` (ICCV 2025 Marr Prize), `FlashInfer` (MLSys 2025), and `Infini-gram mini` (EMNLP 2025).
  - **AI / Foundation Model *Nature · Science · Cell* (NCS) Hallmarks**: `Pluribus` (*Science* 2019), `Halicin` (*Cell* 2020), `AlphaChip` (*Nature* 2021), `AlphaTensor` (*Nature* 2022), `CICERO` (*Science* 2022), `Geneformer`, `AlphaDev`, `Swift` & `RETFound` (*Nature* 2023), `Semantic Entropy`, `Prov-GigaPath`, `CHIEF` & `Larger LLMs Become Less Reliable` (*Nature* 2024), `Centaur` (*Nature* 2025), and `Generative De Novo Antibiotics` (*Cell* 2025).
  - **Classic AI Systems (OSDI) & Milestone Journals (IEEE T-PAMI / JMLR / IEEE T-RO)**: `Ray`, `TVM`, `Alpa`, `Orca` (OSDI classics), `FCN`, `DeepLab`, `Multimodal Machine Learning Survey`, `SENet`, `HRNet`, `ArcFace`, `Transformer-Based Visual Segmentation Survey` (*IEEE T-PAMI*), `VINS-Mono` (*IEEE T-RO*), and `GFlowNet Foundations` (*JMLR*).
- **2 New Top-Pinned Curated Reading Paths** (now **16 total**): *大模型与 AI 殿堂级 NCS（Nature·Science·Cell）主线* (`11 steps`) and *近十年 CCF-A 最佳论文与 T-PAMI 经典主线* (`14 steps`).

### Changed
- Added official award badges / tier upgrades to existing landmark entries: `gpt3-2020` (NeurIPS 2020 Best Paper), `dpo-2023` (NeurIPS 2023 Best Paper Runner-Up), `genie-2024` (upgraded to `L2` + ICML 2024 Best Paper), `dreamfusion-2023` (ICLR 2023 Outstanding Paper), and `deepseek-r1-2025` (*Nature* 2025 peer-reviewed publication).
- Enriched journal and lineage metadata on `faster-rcnn-2015` (IEEE T-PAMI 2017 link), `vllm-2023` (linked `orca-2022` parent), and `llada-2025` (linked `sedd-2024` parent).

## [1.2.0] - 2026-12-19

### Added
- **39 Verified Cross-Domain SOTA Papers** (`data/exp_2026_all_frontiers.json`), expanding the atlas to **531 verified papers** (**136 in 2026**) and **927 DAG lineage edges** (**161 cross-domain**):
  - **LLMs, dLLMs & RLMs**: `Gated DeltaNet` (ICLR 2025), `LLaDA`, `Block Diffusion` (ICLR 2025 Oral), `Mercury`, `Ouro (LoopLM)`, `LLaDA 2.0` (100B MoE), `LLaDA 2.1`, `Recursive Language Models (RLM)`.
  - **Self-Verifiable Reasoning & Geometry**: `DeepSeekMath-V2`, `Aletheia` (Google DeepMind autonomous math), `Geometry-Aware Similarity Metrics` (**NeurIPS 2026 Best Paper**).
  - **Agent Memory & Interoperability**: `A2A Protocol` (Google / Linux Foundation), `Mem0`, `Memory-R1`, `CAMG-RL`.
  - **AI Infra & Serving**: `DFlash` (block-diffusion speculative decoding), `TensorDex` (**SOSP 2026 Distinguished Artifact**), `BitDecoding-FP4` (native Blackwell FP4 KV cache).
  - **3D Vision, Feed-Forward Geometry & SLAM**: `CUT3R`, `StreamVGGT`, `π³ (Pi3)`, `G-CUT3R`, `SAM 3D`, `VIGS-SLAM` (ECCV 2026).
  - **AI4Sci & Frontier Science**: `BoltzGen`, `4D Minimal Virtual Cell` (*Cell* 2026), `SynTnpB` (*Science* 2026), `Dual-Rail Erasure Entangling Gate` (*Nature* 2026), `229Th Optical Nuclear Clocks` (TU Wien & Tsinghua *Nature* 2026, Physics World Breakthrough of the Year), `LM26 Fusion Heating`, `PPPL Generalized Lawson Criterion` (*PRL* 2026), `Molecular Locking Perovskite` (*Nature Energy* 2026), `Solid-State Battery Interface Contouring` (*Nature Energy* 2026), `MatterSim`, `Autonomous Perovskite Closed-Loop Lab` (*Nature* 2026), `Moire Bilayer MoTe2 Quantum Phase Diagrams` (*Nature* 2026), `Inner Speech BCI` (*Cell* 2025), and `Ultrasound Closed-Loop BCI` (*BME Frontiers* 2026).
- **4 New Curated Reading Paths** (now **14 total**): *dLLM 扩散语言、LoopLM 与 RLM 主线*, *AI Agent 长期记忆、RL 与 A2A 主线*, *前馈 3D 几何与流式 GS-SLAM 主线*, and *量子容错、核光钟与聚变能源主线*, alongside enriched `3D 重建`, `推理 RLVR`, `AI Infra FP4`, and `AI4Sci 4D 虚拟细胞` paths.

### Changed
- Updated domain & track labels in `data/taxonomy.json` across `llm`, `reasoning`, `agents`, `infra`, `3d-spatial`, `ai4sci`, `quantum`, and `bci` to reflect the latest 2026 research frontiers.
- Connected `SAM 3D`, `CUT3R`, `π³`, `StreamVGGT`, `VIGS-SLAM`, `Gated DeltaNet`, and `MatterSim` as direct lineage parents into existing downstream 2025–2026 papers.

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
