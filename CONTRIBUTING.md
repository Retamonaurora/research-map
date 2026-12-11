# Contributing to Research Atlas (贡献指南)

感谢你愿意一起完善 **前沿科研演进图谱 (Research Atlas)**！无论是补充一篇里程碑论文、修正某条演化血缘，还是优化前端交互与性能，我们都非常欢迎。

---

## 1. 数据真实性铁律（必须遵守）

本图谱定位于可信的学术索引，所有新增或修改的论文条目必须满足：

- **只收录真实已发表/公开的论文或官方技术报告**，严禁编造标题、arXiv ID、DOI、作者或会议奖项。
- **所有链接必须为可验证的 `https://` 权威来源**（优先顺序：`arXiv` / 会议官方 Proceedings / `Nature` / `Science` / 官方研究博客 / 官方 GitHub 仓库）。
- **时序 DAG 合法性**：`parents` 中引用的上游论文必须已存在且发表时间早于或等于当前论文（`(parent.year, parent.month) <= (paper.year, paper.month)`）。
- 完整字段与 3 板块 / 14 领域 / 28 子方向 ID 规范请参阅 [SCHEMA.md](./SCHEMA.md)。

---

## 2. 快速新增一篇论文（推荐方式）

项目内置了零外部依赖的自动化收录脚本 `add_arxiv.py`：

```bash
# 方式 A：通过 arXiv ID 或链接自动抓取元数据并重建
python3 add_arxiv.py 2412.19437

# 方式 B：从 Zotero 导出的 CSL-JSON 批量导入
python3 add_arxiv.py --zotero path/to/library.json
```

你也可以直接编辑 `data/` 目录下对应的领域 JSON 文件（例如 `data/exp_2026_tab1.json`）。

---

## 3. 提交 PR 前的本地校验

本仓库配置了 GitHub Actions 自动校验，提 Pull Request 前请在本地运行以下命令，确保 **0 errors, 0 warnings**：

```bash
# 1. 检查前端 JS 语法
node --check src/app.js

# 2. 严格模式构建单文件 HTML 与部署包
python3 build.py --strict --dist dist

# 3. 校验 Schema、时间轴 DAG 完整性
python3 verify_data.py

# 4. （如新增了外部 URL）可选：校验链接可访问性
python3 verify_data.py --links
```

---

## 4. Commit 规范建议

推荐使用简洁的 Conventional Commits 风格：

- `data: add <paper-short-name> (<year>)` — 新增或修正论文条目/血缘
- `feat: ...` — 新增前端交互、阅读路线或脚本功能
- `fix: ...` — 修复布局、样式或脚本缺陷
- `perf: ...` — 渲染或打包性能优化
- `docs: ...` — 更新 README / SCHEMA 等文档

---

## 5. 不想写代码？也可以直接提 Issue 提名论文

点击仓库的 **Issues → New Issue → 提名新论文 (Nominate a Paper)**，填写论文标题、链接和推荐理由即可！
