<div align="center">
  <img src="assets/logos/logo-1.svg" alt="Research Atlas Logo" width="84" height="84" />
  <h1>前沿科研演进图谱 · Research Atlas (2012–2026)</h1>
  <p><strong>零运行时依赖 · 一屏 100vh 高密度毛玻璃 · 可离线 PWA 的前沿科研演化地图</strong></p>
  <p>
    <a href="https://retamonaurora.github.io/research-map/">
      <img src="https://img.shields.io/badge/Live_Demo-在线访问-1D4ED8?style=for-the-badge" alt="Live Demo" />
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
    <strong>简体中文</strong> · <a href="./README.en.md">English</a> · <a href="https://retamonaurora.github.io/research-map/">🌐 在线体验</a> · <a href="./CONTRIBUTING.md">🤝 参与贡献</a> · <a href="./SCHEMA.md">📐 数据规范</a>
  </p>
</div>

---

## 界面预览

> **深空极光毛玻璃（默认）** — 一屏 `100vh` 零上下滚动，渐进式“智能爆发”非线性时间轴，悬停即显完整上下游技术血缘。

![Research Atlas — Dark Aurora Glass](./docs/screenshots/atlas-dark.png)

<details>
<summary><strong>点击查看更多界面：Best Paper 追踪看板、高对比日间 &amp; 赛博霓虹 / 幽林森罗多主题</strong></summary>

#### 🏅 顶会 Best Paper 追踪看板（`2015–2026` 覆盖矩阵 + 已读进度追踪 + 一键定位图谱）
![Research Atlas — Best Paper Tracker](./docs/screenshots/atlas-bestpaper.png)

#### 专题阅读主线（`1 → N` 序号徽标 + 金色演进箭头 + 底部步进器）
![Research Atlas — Reading Path](./docs/screenshots/atlas-reading-path.png)

#### 晴昼霜雪（冰蓝紫霞渐变 + 高对比白磨砂主题）
![Research Atlas — High-Contrast Daylight](./docs/screenshots/atlas-light.png)

#### 赛博霓虹（Cyber Neon 主题）
![Research Atlas — Cyber Neon](./docs/screenshots/atlas-neon.png)

#### 幽林森罗（Emerald Forest 主题 + 4 主题调色盘）
![Research Atlas — Emerald Forest](./docs/screenshots/atlas-forest.png)

</details>

---

## 核心特性

- **700 篇经联网核验的里程碑论文（2012–2026.12）**：含 **136 篇 2026 全年前沿工作**、**1149 条 DAG 技术血缘连线**（其中 **243 条**跨领域桥接）与 **209 篇官方奖项论文**，系统补齐 **2015–2026 近十二年**全量活跃届次 CCF-A / 系统 / 图形与机器人顶会 Best Paper（NeurIPS / ICLR / ICML / CVPR / ICCV Marr Prize / ECCV / ACL / EMNLP / MLSys / OSDI / SOSP / SIGGRAPH / RSS / CoRL）、Test-of-Time 时间检验奖、大模型/AI 殿堂级 **Nature · Science · Cell (NCS)** 成果与 **IEEE T-PAMI / JMLR / IEEE T-RO** 里程碑期刊论文。
- **三大板块 · 14 核心领域 · 28 子方向**：
  - **基础模型与系统（268 篇）**：LLM、扩散模型与 RLM（GPT-3 / SEDD / Gated Attention / LLaDA 1/2/2.1 / Block Diffusion / Mercury / Ouro LoopLM / Gated DeltaNet / RLM） · 对齐、自验证推理与 RL（DPO / Pluribus / Semantic Entropy / DeepSeek-R1 Nature / DeepSeekMath-V2 / Aletheia / Centaur / Artificial Hivemind / Nemotron-Cascade） · 智能体、记忆 RL 与 A2A（CICERO Science / MCP / A2A / Mem0 / Memory-R1 / CAMG-RL） · AI Infra、系统编译与高效引擎（Ray / TVM / Lottery Ticket / AlphaChip / Alpa / Orca / FlashInfer / FlashAttention-4 / BitDecoding-FP4 / DFlash / TensorDex / OSDI / SOSP）
  - **视觉、3D 与具身（261 篇）**：视觉、T-PAMI 与 VLM/VL-JEPA（FCN / DeepLab / SENet / HRNet / ArcFace / Taskonomy / RETFound / Prov-GigaPath / I-JEPA / LeJEPA / SigLIP 2 / InternVL3 / Qwen3-VL / VL-JEPA） · 生成、视频与 JEPA 世界模型（Neural ODE / EDM / Genie ICML Best Paper / VAR / Generative Image Dynamics / V-JEPA 1/2/2.1 / LeVJEPA / DINO-WM / Genie 4 / Cosmos 3） · 3D 视觉、前馈重建与 SLAM（COLMAP / ORB-SLAM / VINS-Mono / RAFT / DreamFusion / 3DGS / BrickGPT ICCV Marr Prize / CUT3R / π³ / VGGT / StreamVGGT / SAM 3D / VIGS-SLAM） · 具身智能、VLA 与 RUA 代理（UniAD / Swift Nature / 1000-Layer RL / π0~π0.7 / GR00T 2 / OpenRUA / SpecRUA / Unified-RUA / RoboJEPA / RSS / CoRL）
  - **前沿科学（171 篇）**：AI for Science（AlphaFold 2/3 / Halicin & De Novo Antibiotics Cell / AlphaTensor / AlphaDev / Geneformer / CHIEF / 4D 极简虚拟细胞 / BoltzGen / AlphaGenome / RFdiffusion3） · 生命科学与生物医药（SynTnpB / Prime Assembly / 体内 CAR-T） · 量子计算与量子信息（$^{229}\text{Th}$ 光学核光钟 / 双轨擦除纠缠门 / Willow） · 可控核聚变与新能源（广义劳森聚变判据 / LM26 磁靶压缩 / 分子锁锂钙钛矿 / 固态界面抑空洞） · 前沿新材料与凝聚态（MatterGen / MatterSim / 自主闭环钙钛矿 / 转角 $\text{MoTe}_2$ 相图） · 脑机接口与神经工程（内心独白解码 / 经颅超声闭环 BCI）
- **一屏 `100vh` 零卡顿毛玻璃画布**：Canvas 精确测宽排布实现 0 截断 / 0 重叠；`requestAnimationFrame` + GPU `translate3d` 悬停渲染（平均 `0.01ms`），无巨型模糊层与重排卡顿。
- **渐进式非线性时间标尺 & 年份快聚**：近年高密度区自动拉伸，**点击标尺上的任意年份**（如 `2026`）可全宽展开聚焦并展示季度/月度刻度。
- **16 条精选学习主线（Reading Paths）**：置顶涵盖 **大模型与 AI 殿堂级 NCS 主线**、**近十年 CCF-A 最佳论文与 T-PAMI 经典主线**、**JEPA 世界模型**、**VLM → VLA → RUA**、**dLLM 扩散与 RLM**、**Agent 记忆与 A2A**、**前馈 3D 与流式 GS-SLAM**、**量子核光钟与聚变能源** 等全部热点路线，自带 `1→N` 编号、金色顺序连线、阅读进度条与键盘 `← / →` 步进学习，并支持跨板块血缘一键跳转。
- **🏅 顶会 Best Paper 追踪看板（快捷键 `B` / 顶栏 `🏅 榜单`）**：内置宽幅毛玻璃追踪台，按 **全部学术奖项（200）/ 最佳与杰出（178）/ 荣誉提名与 Oral（12）/ 时间检验奖（10）/ 科学突破与重磅（9）** 分类管理；提供 **顶会 × 获奖届次（2015–2026）覆盖矩阵**，实现 2015–2026 全部活跃届次 **0 空缺** 且多会合一分类每年均包含 **>= 2 篇**获奖工作（`—` 区分双年展休会与 `ICLR 2020` 未设奖届次），联动个人已读完成度、跨板块定位回图谱与原文直达。
- **效率工具全家桶**：
  - 全局 `Ctrl+K` / `/` 跨板块瞬时搜索，支持上下键直接跳转；详情抽屉内点击机构/顶会即可一键过滤；
  - 一键复制 **BibTeX** 引用与 **Markdown 笔记卡片**；
  - 零依赖离线导出 **2× Retina 高清 PNG** 图谱海报；
  - 本地离线研读笔记、已读/星标持久化与 JSON 备份导入导出。
- **四套高对比渐变毛玻璃主题（调色盘一键切换）**：内置 **深空极光 (`dark`)**、**晴昼霜雪 (`light`, 冰蓝紫霞渐变 + 高对比白磨砂)**、**赛博霓虹 (`neon`, 幻紫电青玫红双色流光玻璃 + 专属霓虹域色)** 与 **幽林森罗 (`forest`, 翡翠苍翠松青与琥珀萤火 + 专属森系域色)**，全画布半透明渐变透光并完整联动 `2× Retina PNG` 导出。
- **零外部依赖 · 离线可用 PWA**：编译为单文件 `index.html`（~1.0 MB），支持浏览器“安装到桌面”、断网离线访问，也可双击本地直接打开。

---

## 架构与自动化部署流水线

整个项目采用 **“声明式 JSON 数据源 + Python 零依赖编译器 + 原生前端引擎 + GitHub Actions 自动发布”** 的极简现代静态架构：

```mermaid
flowchart LR
    A["data/*.json<br/>700 篇论文 + taxonomy"] --> B["python3 build.py --strict --dist dist"]
    C["src/<br/>template.html · styles.css · app.js"] --> B
    D["add_arxiv.py<br/>arXiv API / Zotero 导入"] -.-> A
    B --> E["verify_data.py<br/>Schema & DAG 校验"]
    E --> F["dist/<br/>index.html + PWA + 哈希 sw.js"]
    F --> G["GitHub Actions CI/CD"]
    G --> H["GitHub Pages / Cloudflare Pages / Vercel"]
```

---

## 快速开始

### 1. 在线使用（推荐）
直接访问 **[https://retamonaurora.github.io/research-map/](https://retamonaurora.github.io/research-map/)**，在 Chrome / Edge 地址栏右侧点击 **「安装应用」** 即可作为独立桌面 App 使用（自动联网更新，断网可离线浏览）。

### 2. 本地克隆与编译
仅需 **Python 3.10+**（无需安装任何第三方 pip/npm 依赖）：

```bash
git clone https://github.com/Retamonaurora/research-map.git
cd research-map

# 严格校验数据并编译单文件 index.html + 部署目录 dist/
python3 build.py --strict --dist dist

# 运行完整 Schema 与血缘 DAG 校验（加 --links 可同时校验外链可访问性）
python3 verify_data.py
```

编译后直接双击 `index.html`，或在 `dist/` 启动任意静态服务即可预览：
```bash
python3 -m http.server 8080 --directory dist
```

### 3. 一键收录新论文（arXiv / Zotero）
使用内置的 [add_arxiv.py](./add_arxiv.py) 自动拉取元数据、写入数据文件并重新编译：

```bash
# 从 arXiv ID 或 URL 收录单篇论文
python3 add_arxiv.py 2412.19437

# 从 Zotero 导出的 CSL-JSON 批量导入
python3 add_arxiv.py --zotero my-library.json
```

### 4. 部署你自己的版本（Fork 一键上线）
- **GitHub Pages**：Fork 本仓库 → 进入 **Settings → Pages → Source 选择 GitHub Actions** → 推送 `main` 或手动触发 workflow，约 25 秒自动上线 HTTPS。
- **Cloudflare Pages / Vercel**：直接导入你的 Git 仓库，构建命令填 `python3 build.py --strict --dist dist`，输出目录填 `dist`（已内置 [vercel.json](./vercel.json) 与 `_headers`）。

---

## 快捷键一览

| 快捷键 / 手势 | 功能说明 |
| :--- | :--- |
| `Ctrl + K` 或 `/` | 唤起全局跨板块搜索（`↑ / ↓` 选择，`Enter` 跨板块跳转） |
| `B` | 打开 / 关闭 **顶会 Best Paper 追踪看板** |
| `0` / 双击空白泳道 | 重置时间轴缩放为 `100%` 一屏全览 |
| `+` / `-` 或 `Ctrl + 滚轮` | 缩放时间轴（放大至 `>100%` 后支持鼠标按住拖拽平移） |
| `点击时间标尺年份` | 快速聚焦展开该年份区间（含月度/季度精细刻度） |
| `双击左侧领域名称` | 独占全屏展开该单一领域，深度浏览论文细节 |
| `←` / `→` | 在激活「阅读路线」时切换上/下一篇主线论文 |
| `Esc` | 关闭抽屉 / 弹窗 / 退出聚焦或阅读路线 |

---

## 目录结构

```text
research-map/
├── .github/
│   ├── workflows/deploy.yml      # GitHub Actions CI 校验 + GitHub Pages 自动部署
│   ├── ISSUE_TEMPLATE/           # 论文提名与 Bug 反馈表单模板
│   └── PULL_REQUEST_TEMPLATE.md  # PR 自检清单
├── assets/
│   ├── icons/                    # PWA 192px / 512px / Apple Touch 图标
│   └── logos/                    # 品牌 Logo SVG / PNG / Windows ICO
├── data/
│   ├── taxonomy.json             # 3 板块 / 14 领域 / 28 子方向分类树
│   └── *.json                    # 按板块与主题拆分的 13 份论文数据（共 700 篇）
├── docs/screenshots/             # README 高清界面截图
├── src/
│   ├── template.html             # 单文件页面骨架与 PWA 注册
│   ├── styles.css                # 深空极光 & 浅色液态毛玻璃样式系统
│   └── app.js                    # Canvas 排布引擎、DAG 血缘、阅读路线、搜索与 PNG 导出
├── add_arxiv.py                  # arXiv Atom API & Zotero CSL-JSON 一键收录工具
├── build.py                      # 严格校验编译器（输出单文件 index.html + dist/）
├── verify_data.py                # Schema、时序 DAG 与外链 HTTP 状态检测
├── manifest.webmanifest          # PWA 应用清单
├── sw.js                         # Network-First 离线缓存 Service Worker
├── vercel.json                   # Vercel 零配置构建声明
├── SCHEMA.md                     # 数据契约与分类 ID 规范
├── CONTRIBUTING.md               # 贡献与论文提交流程指南
├── CHANGELOG.md                  # 版本演进记录
└── LICENSE                       # MIT 开源协议
```

---

## 参与贡献与开源协议

- 欢迎通过 **[提名新论文 Issue](https://github.com/Retamonaurora/research-map/issues/new?template=add-paper.yml)** 或提交 **Pull Request** 补充你心目中的里程碑论文与血缘脉络，详见 [CONTRIBUTING.md](./CONTRIBUTING.md)。
- 本项目基于 **[MIT License](./LICENSE)** 开源。
