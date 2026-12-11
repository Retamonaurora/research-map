# 前沿科研演进图谱（2012–2026） / Research Atlas

零依赖离线单文件 HTML 交互式科研演化图谱：**深空极光毛玻璃（默认）+ 浅色液态毛玻璃（一键切换）**，一屏 `100vh` 零上下滚动高密度呈现 **380 篇**经联网核验的里程碑论文与 **610 条**血缘演进脉络（含 Best Paper、时间检验奖与诺奖等权威成果）。

## 三大板块 · 14 个核心领域

1. **基础模型与系统（128 篇）**：LLM 架构与扩展 · 对齐、推理与强化学习 · AI 智能体与自主系统 · AI Infra 与高效系统
2. **视觉、3D 与具身（130 篇）**：2D 视觉与统一多模态 · 生成模型、视频与世界模型 · 3D 视觉、空间重建与 SLAM（COLMAP / ORB-SLAM / NeRF / Instant-NGP / 3DGS / DUSt3R / VGGT 等） · 具身智能与机器人（含 π0 / π0.5 / π*0.6 / π0.7 等）
3. **前沿科学（122 篇）**：AI for Science · 生命科学与生物医药 · 量子计算与量子信息 · 可控核聚变与新能源 · 前沿新材料与凝聚态 · 脑机接口与神经工程

## 目录结构（`D:\AAA_Programs\research-map`）

```text
research-map/
├── index.html          # 直接双击即可离线使用的单文件毛玻璃图谱
├── papers-data.json    # 自动合并后的完整 JSON 数据集（380 篇）
├── build.py            # 校验并编译单文件 index.html 的构建脚本
├── verify_data.py      # Schema、DAG 时序与外链 HTTP 校验脚本
├── SCHEMA.md           # 数据结构与 3 板块 / 14 领域 / 28 子方向规范
├── data/               # 分类体系与模块化论文数据（taxonomy.json + *.json）
└── src/                # 前端源码（template.html / styles.css / app.js）
```

## 本地使用与构建（Windows）

- **直接浏览**：双击 `index.html` 即可在浏览器离线打开。
- **常用交互**：
  - 顶部一键切换三大板块 Tab、检索（`/`）、按 `L1/L2/L3` 或 `🏆 获奖` 过滤、切换深空暗色/浅色液态毛玻璃；
  - 鼠标悬停芯片高亮完整上下游演化血缘并弹出毛玻璃预览卡，点击打开右侧详情抽屉（支持跨板块血缘跳转与本地研读笔记）；
  - **双击左侧领域栏**可独占全屏聚焦展开该领域，按 `Esc` 返回；`Ctrl + 滚轮` 或 `+ / − / 0` 控制横向缩放。
- **修改数据后重新编译**：
  ```powershell
  python build.py --strict
  python verify_data.py --links
  ```
