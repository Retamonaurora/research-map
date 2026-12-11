## 变更说明 / Summary

<!-- 简要描述本次 PR 新增的论文、修复的问题或优化的功能 -->

## 变更类型 / Type of Change

- [ ] 新增/修正论文数据 (`data/*.json`)
- [ ] 前端交互 / 视觉 / 性能优化 (`src/*`)
- [ ] 构建脚本 / 工具链 (`build.py`, `add_arxiv.py`, `verify_data.py`)
- [ ] 文档 / 配置 (`README.md`, `SCHEMA.md`, `.github/*`)

## 提交前自检 / Checklist

- [ ] 所有新增论文标题、发表年月、会议/期刊、奖项与 `https://` 链接均已核验真实存在
- [ ] `node --check src/app.js` 通过
- [ ] `python3 build.py --strict --dist dist` 通过（0 errors, 0 warnings）
- [ ] `python3 verify_data.py` 通过（无悬空或倒置的 `parents` 血缘引用）
- [ ] 如修改了 UI/样式，已在深色极光与浅色液态毛玻璃双主题下确认 `100vh` 无溢出与重叠
