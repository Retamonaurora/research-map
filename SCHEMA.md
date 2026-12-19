# Research Atlas Data Contract (SCHEMA.md)

## 1. Taxonomy Hierarchy (3 Pillars -> 14 Domains -> 28 Tracks)

Use ONLY the exact IDs below for `pillar`, `domain`, and `track`.

### Pillar `foundation` — 基础模型与系统 (`Foundation Models & Systems`)
- Domain `llm` — LLM、扩散模型与 RLM (`LLMs, dLLMs, Linear Attn & RLMs`)
  - Track `llm-arch` — dLLM、LoopLM 与 Gated DeltaNet
  - Track `llm-scaling` — 预训练、千亿扩展与 RLM 递归
- Domain `reasoning` — 对齐、自验证推理与 RL (`Alignment, Self-Verifiable Reasoning & RL`)
  - Track `rl-align` — 安全对齐与流形几何表征
  - Track `rl-reasoning` — CoT、RLVR 与自验证数学证明
- Domain `agents` — 智能体、记忆 RL 与 A2A (`AI Agents, Memory RL & A2A`)
  - Track `agent-tool` — 编码代理与 RL 长期记忆管理
  - Track `agent-multi` — MCP/A2A 互操作、GUI 与科研代理
- Domain `infra` — AI Infra、FP4 与高效系统 (`AI Infra, FP4 Serving & Systems`)
  - Track `infra-train` — 分布式训练、Kernel 与低比特
  - Track `infra-serve` — FP4 KV 解码、块投机与张量存储

### Pillar `visual-embodied` — 视觉、3D 与具身 (`Vision, 3D & Embodied AI`)
- Domain `vision-vlm` — 视觉、VLM 与 VL-JEPA (`Vision, VLMs & VL-JEPA`)
  - Track `cv-core` — 视觉骨干、自监督与 I/LeJEPA
  - Track `mm-vlm` — VLM、VL-JEPA 与统一多模态
- Domain `gen-world` — 生成、视频与 JEPA 世界模型 (`Generative, Video & JEPA World Models`)
  - Track `gen-img` — 变分、对抗、扩散与流匹配
  - Track `gen-world` — 视频世界模型与 JEPA 潜空间
- Domain `3d-spatial` — 3D 视觉、前馈重建与 SLAM (`3D Vision, Feed-Forward 3D & SLAM`)
  - Track `3d-recon` — SfM、3DGS 与 SAM 3D 万物重建
  - Track `3d-slam` — 流式前馈 π³/CUT3R 与惯导高斯 SLAM
- Domain `embodied` — 具身智能、VLA 与 RUA 代理 (`Embodied AI, VLA & Robot-Use Agents`)
  - Track `emb-vla` — VLA、RUA 机器人代理与 WAM
  - Track `emb-ctrl` — 灵巧操作、JEPA 规划与通用人形

### Pillar `science` — 前沿科学 (`AI4Sci & Frontier Science`)
- Domain `ai4sci` — AI for Science（科学智能） (`AI for Science`)
  - Track `sci-bio` — 全原子设计、基因组与 4D 虚拟细胞
  - Track `sci-phys` — 气象、形式化数学与发现 AI
- Domain `life` — 生命科学与生物医药 (`Life Sciences & Biomedicine`)
  - Track `life-gene` — 基因编辑与合成生物学
  - Track `life-cell` — mRNA、细胞治疗与单细胞组学
- Domain `quantum` — 量子计算与量子信息 (`Quantum Computing & Information`)
  - Track `q-ec` — 容错纠错与擦除量子比特
  - Track `q-hw` — 中性原子、超导与 229Th 核光钟
- Domain `energy` — 可控核聚变与新能源 (`Nuclear Fusion & Clean Energy`)
  - Track `en-fusion` — 惯性与磁约束核聚变突破
  - Track `en-storage` — 钙钛矿光伏与下一代电池
- Domain `materials` — 前沿新材料与凝聚态 (`Advanced Materials & Condensed Matter`)
  - Track `mat-super` — 魔角二维材料与非常规超导
  - Track `mat-auto` — 拓扑物态与自主材料实验室
- Domain `bci` — 脑机接口与神经工程 (`Brain-Computer Interfaces`)
  - Track `bci-decode` — 高通量、内心独白与语音解码
  - Track `bci-hw` — 柔性微电极与经颅超声闭环接口

## 2. Paper Entry JSON Schema

Each `data/*.json` file (except `taxonomy.json`) MUST be a JSON array of paper objects:

```json
{
  "id": "colmap-sfm-2016",
  "title": "Structure-from-Motion Revisited",
  "titleZh": "COLMAP：运动恢复结构（SfM）重建里程碑",
  "shortLabel": "COLMAP",
  "year": 2016,
  "month": 6,
  "pillar": "visual-embodied",
  "domain": "3d-spatial",
  "track": "3d-recon",
  "tier": 1,
  "award": "CVPR 2016 里程碑开源重建标准（可选）",
  "authors": "Johannes L. Schönberger, Jan-Michael Frahm",
  "org": "UNC Chapel Hill / ETH Zurich",
  "venue": "CVPR 2016",
  "summary": "系统性重构增量式运动恢复结构管线，提出几何验证与鲁棒光束平差优化，成为 NeRF 与 3DGS 时代事实标准的相机位姿与稀疏点云重建引擎。",
  "impact": "支撑绝大多数神经渲染与 3D 视觉工作流的核心开源底座",
  "tags": ["SfM", "3D重建", "多视图几何"],
  "url": "https://openaccess.thecvf.com/content_cvpr_2016/html/Schonberger_Structure-From-Motion_Revisited_CVPR_2016_paper.html",
  "links": [
    { "label": "CVPR 原文", "url": "https://openaccess.thecvf.com/content_cvpr_2016/html/Schonberger_Structure-From-Motion_Revisited_CVPR_2016_paper.html", "type": "paper" }
  ],
  "parents": []
}
```

### Field Constraints
- `id`: unique lowercase kebab-case string (`[a-z0-9-]+`).
- `year`: integer between `2012` and `2026`; `month`: integer between `1` and `12`.
- `tier`: `1` (L1 奠基里程碑), `2` (L2 核心突破), `3` (L3 前沿进展).
- `award` (optional): verified award string (Best Paper / Test of Time / Nobel Prize / Breakthrough Prize, etc.).
- `url` & `links[].url`: verified `https://` URLs only.
- `parents`: array of valid earlier paper `id` strings (`(parent.year, parent.month) <= (paper.year, paper.month)`).

## 3. Build & Validation Commands

- **Strict build + deploy bundle**: `python3 build.py --strict --dist dist`
- **Schema & DAG validation**: `python3 verify_data.py` (append `--links` to probe HTTP reachability)
- **CLI ingestion**: `python3 add_arxiv.py <arxiv-id-or-url>` or `python3 add_arxiv.py --zotero <csl-json>`
