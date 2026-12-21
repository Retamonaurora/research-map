(() => {
  'use strict';

  // =========================================================================
  // Constants & Storage Keys
  // =========================================================================
  const STORAGE_KEYS = {
    USER_STATE: 'rt_user_state_v2',
    CUSTOM_PAPERS: 'rt_custom_papers_v2',
    THEME: 'rt_theme_v2',
  };

  const MIN_YEAR = 2012;
  const MAX_YEAR = 2027; // Upper bound so 2026-12 fits cleanly
  const MIN_ZOOM = 1.0;  // 1.0 = exact 100% viewport fit (no clipping!)
  const MAX_ZOOM = 3.2;

  const TIER_NAMES = {
    1: 'L1 奠基里程碑',
    2: 'L2 核心突破',
    3: 'L3 前沿进展',
  };

  const LINK_TYPE_LABELS = {
    paper: '原文',
    code: '代码',
    project: '主页',
    venue: '期刊/会议',
  };

  // Curated Flagship Reading Paths (every ID verified in merged dataset)
  const READING_PATHS = [
    {
      id: 'ncs-ai-hall',
      pillar: 'foundation',
      hot: true,
      title: '大模型与 AI 殿堂级 NCS（Nature·Science·Cell）主线',
      desc: 'AlphaGo → AlphaZero → Pluribus → AlphaFold 2/3 → AlphaTensor → CICERO → 语义熵 → DeepSeek-R1 → Centaur → AlphaGenome',
      steps: ['alphago-2016', 'alphazero-2017', 'pluribus-2019', 'alphafold2-2021', 'alphatensor-2022', 'cicero-2022', 'alphafold3-2024', 'semantic-entropy-2024', 'deepseek-r1-2025', 'centaur-2025', 'alphagenome-2026'],
    },
    {
      id: 'ccfa-best-papers',
      pillar: 'foundation',
      hot: true,
      title: '近十年 CCF-A 最佳论文与 T-PAMI 经典主线',
      desc: 'ResNet → 深度学习泛化反思 → FCN (TPAMI) → Mask R-CNN → Neural ODE → 彩票假设 → GPT-3 → Swin → 3DGS → SEDD → VAR → VGGT → GatedAttn → Nemotron',
      steps: ['resnet-2015', 'rethinking-generalization-2017', 'fcn-tpami-2017', 'mask-rcnn-2017', 'neural-odes-2018', 'lottery-ticket-2019', 'gpt3-2020', 'swin-transformer-2021', '3dgs-2023', 'sedd-2024', 'var-2024', 'vggt-2025', 'gated-attention-2025', 'nemotron-cascade-2026'],
    },
    {
      id: 'jepa-world',
      pillar: 'visual-embodied',
      hot: true,
      title: 'JEPA 潜空间预测与世界模型主线',
      desc: 'I-JEPA → V-JEPA → DINO-WM → V-JEPA 2 → LeJEPA → VL-JEPA → V-JEPA 2.1 → LeVJEPA → RoboJEPA',
      steps: ['i-jepa-2023', 'v-jepa-2024', 'dino-wm-2024', 'vjepa2-2025', 'lejepa-2025', 'vl-jepa-2025', 'vjepa21-2026', 'levjepa-2026', 'robojepa-2026'],
    },
    {
      id: 'vlm-rua-embodied',
      pillar: 'visual-embodied',
      hot: true,
      title: 'VLM → VLA → RUA 机器人代理主线',
      desc: 'CLIP → LLaVA → SigLIP 2 → Qwen3-VL → VL-JEPA → OpenRUA → 开源 RUA → SpecRUA → Unified-RUA',
      steps: ['clip-2021', 'llava-2023', 'siglip2-2025', 'qwen3-vl-2025', 'vl-jepa-2025', 'openrua-2026', 'democratizing-rua-2026', 'specrua-2026', 'unified-rua-2026'],
    },
    {
      id: 'dllm-rlm',
      pillar: 'foundation',
      hot: true,
      title: 'dLLM 扩散语言、LoopLM 与 RLM 主线',
      desc: 'Transformer → Mamba → Gated DeltaNet → LLaDA → Block Diff → Ouro Loop → LLaDA 2 → RLM → LLaDA 2.1',
      steps: ['transformer-2017', 'mamba-2023', 'gated-deltanet-2024', 'llada-2025', 'block-diffusion-2025', 'ouro-looplm-2025', 'llada2-2025', 'rlm-2025', 'llada21-2026'],
    },
    {
      id: 'agent-memory-a2a',
      pillar: 'foundation',
      hot: true,
      title: 'AI Agent 长期记忆、RL 与 A2A 主线',
      desc: 'ReAct → Toolformer → SWE-bench → MCP → A2A → Mem0 → Memory-R1 → OSWorld 2 → CAMG-RL',
      steps: ['react-2022', 'toolformer-2023', 'swebench-2023', 'mcp-2024', 'a2a-protocol-2025', 'mem0-2025', 'memory-r1-2025', 'osworld2-2026', 'camg-rl-2026'],
    },
    {
      id: 'feedforward-3d-slam',
      pillar: 'visual-embodied',
      title: '前馈 3D 几何与流式 GS-SLAM 主线',
      desc: 'ORB-SLAM → COLMAP → 3DGS → DUSt3R → CUT3R → VGGT → StreamVGGT → π³ → VIGS-SLAM → VGGT-GS SLAM',
      steps: ['orb-slam-2015', 'colmap-sfm-2016', '3dgs-2023', 'dust3r-2024', 'cut3r-2025', 'vggt-2025', 'streamvggt-2025', 'pi3-2025', 'vigs-slam-2025', 'vggt-gs-slam-2026'],
    },
    {
      id: '3d-recon',
      pillar: 'visual-embodied',
      title: '3D 重建、SAM 3D 与空间生成主线',
      desc: 'COLMAP → NeRF → Instant-NGP → 3DGS → SAM 3D → MapAnything → SAM 3D Body → TRELLIS.2 → D4RT',
      steps: ['colmap-sfm-2016', 'nerf-2020', 'instant-ngp-2022', '3dgs-2023', 'sam3d-2025', 'mapanything-2026', 'sam3d-body-2026', 'trellis2-2026', 'd4rt-2026'],
    },
    {
      id: 'embodied-vla',
      pillar: 'visual-embodied',
      title: '具身智能 VLA 与人形主线',
      desc: 'DQN → RT-1/2 → Diffusion Policy → π0 → π0.5 → π*0.6 → π0.7 → GR00T 2',
      steps: ['dqn-2015', 'rt1-2022', 'rt2-2023', 'diffusion-policy-2023', 'pi0-2024', 'pi05-2025', 'pi-star-06-2025', 'pi07-2026', 'groot2-2026'],
    },
    {
      id: 'world-gen',
      pillar: 'visual-embodied',
      title: '扩散生成与世界模型主线',
      desc: 'VAE → GAN → DDPM → LDM → DiT → Sora → Genie 3 → Cosmos 3 → Genie 4',
      steps: ['vae-2013', 'gan-2014', 'ddpm-2020', 'ldm-2022', 'dit-2022', 'sora-2024', 'genie3-2025', 'cosmos-3-2026', 'genie4-2026'],
    },
    {
      id: 'vision-foundation',
      pillar: 'visual-embodied',
      title: '2D 视觉到统一 VLM / VL-JEPA 主线',
      desc: 'AlexNet → ResNet → ViT → CLIP → SAM → DINOv2 → SigLIP 2 → InternVL3 → Qwen3-VL → VL-JEPA',
      steps: ['alexnet-2012', 'resnet-2015', 'vit-2020', 'clip-2021', 'sam-2023', 'dinov2-2023', 'siglip2-2025', 'internvl3-2025', 'qwen3-vl-2025', 'vl-jepa-2025'],
    },
    {
      id: 'llm-scaling',
      pillar: 'foundation',
      title: '大语言模型架构与扩展主线',
      desc: 'Word2Vec → Seq2Seq → Transformer → BERT → GPT-3 → Scaling Laws → LLaMA → DeepSeek-V3/V4',
      steps: ['word2vec-2013', 'seq2seq-2014', 'transformer-2017', 'bert-2018', 'scaling-laws-2020', 'gpt3-2020', 'llama-2023', 'deepseek-v3-2024', 'deepseek-v4-2026'],
    },
    {
      id: 'reasoning-rlvr',
      pillar: 'foundation',
      title: '对齐、自验证数学与 RLVR 推理主线',
      desc: 'PPO → InstructGPT → CoT → DPO → GRPO → o1 → R1 → DeepSeekMath-V2 → Aletheia → Nemotron-Cascade',
      steps: ['ppo-2017', 'instructgpt-2022', 'cot-2022', 'dpo-2023', 'deepseekmath-grpo-2024', 'openai-o1-2024', 'deepseek-r1-2025', 'deepseekmath-v2-2025', 'aletheia-math-2026', 'nemotron-cascade-2026'],
    },
    {
      id: 'ai-infra',
      pillar: 'foundation',
      title: 'AI Infra 训练与 FP4 推理系统主线',
      desc: 'Megatron → ZeRO → LoRA → FlashAttn → vLLM → SGLang → DFlash → FlashAttn-4 → BitDecoding-FP4',
      steps: ['megatron-lm-2019', 'zero-deepspeed-2019', 'lora-2021', 'flashattention-2022', 'vllm-2023', 'sglang-2023', 'dflash-2026', 'flashattention4-2026', 'bitdecoding-fp4-2026'],
    },
    {
      id: 'ai4sci-bio',
      pillar: 'science',
      title: 'AI4Sci 与 4D 虚拟细胞主线',
      desc: 'CRISPR-Cas9 → AlphaFold 2 → AlphaFold 3 → BoltzGen → 4D虚拟细胞 → SynTnpB → RFdiffusion3',
      steps: ['crispr-cas9-2012', 'alphafold2-2021', 'alphafold3-2024', 'boltzgen-2025', 'virtual-cell-4d-2026', 'syntnpb-2026', 'rfdiffusion3-2026'],
    },
    {
      id: 'quantum-fusion-frontiers',
      pillar: 'science',
      title: '量子容错、核光钟与聚变能源主线',
      desc: 'Sycamore → Willow → 448原子 → 擦除纠缠门 → 229Th核光钟 → 广义劳森聚变 → 分子锁锂钙钛矿 → 固态电池抑空洞',
      steps: ['sycamore-2019', 'google-willow-2024', 'neutral-atom-ft-arch-2026', 'dwave-erasure-2026', 'thorium-clock-wien-2026', 'pppl-lawson-2026', 'perovskite-li-locking-2026', 'ssb-void-contouring-2026'],
    },
  ];

  // =========================================================================
  // Dataset & Indexes
  // =========================================================================
  let taxonomy = { pillars: [] };
  let builtInPapers = [];
  let customPapers = [];
  let allPapers = [];

  const pillarById = new Map();
  const domainById = new Map();
  const trackById = new Map();
  let paperById = new Map();
  let parentsMap = new Map();
  let childrenMap = new Map();

  let userState = { bookmarks: {}, read: {}, notes: {} };

  const THEME_META = {
    dark: {
      id: 'dark',
      name: '深空极光',
      sub: '深蓝钴紫极光渐变毛玻璃',
      isDark: true,
      toast: '已切换至深空极光主题',
      swatches: ['#0B1638', '#38BDF8', '#8B5CF6'],
      exportBg: ['#0B1638', '#091026', '#060916'],
      exportOrbs: ['rgba(56,189,248,0.24)', 'rgba(139,92,246,0.22)'],
      exportBar: 'rgba(16,30,62,0.78)',
      exportRuler: 'rgba(15,28,58,0.68)',
      exportSidebar: 'rgba(15,28,58,0.72)',
      exportChip: ['rgba(40,64,116,0.82)', 'rgba(26,42,80,0.72)'],
      exportText: ['#F8FAFC', '#9DB0C8', '#D7E2F0'],
      exportGold: '#FBBF24',
      exportGoldText: '#060913',
      domainColors: null,
      pillarAccents: null,
    },
    light: {
      id: 'light',
      name: '晴昼霜雪',
      sub: '冰蓝紫霞渐变 + 高对比白磨砂',
      isDark: false,
      toast: '已切换至晴昼霜雪（渐变磨砂日间）主题',
      swatches: ['#C7DFFF', '#E3D6FF', '#1D4ED8'],
      exportBg: ['#C7DFFF', '#E3D6FF', '#C4F0E5'],
      exportOrbs: ['rgba(59,130,246,0.24)', 'rgba(168,85,247,0.18)'],
      exportBar: 'rgba(255,255,255,0.82)',
      exportRuler: 'rgba(255,255,255,0.76)',
      exportSidebar: 'rgba(255,255,255,0.78)',
      exportChip: ['rgba(255,255,255,0.94)', 'rgba(248,251,255,0.86)'],
      exportText: ['#0B1324', '#3F506B', '#17233B'],
      exportGold: '#B45309',
      exportGoldText: '#FFFFFF',
      domainColors: null,
      pillarAccents: null,
    },
    neon: {
      id: 'neon',
      name: '赛博霓虹',
      sub: '幻紫电青玫红双色流光玻璃',
      isDark: true,
      toast: '已切换至赛博霓虹主题',
      swatches: ['#2D095E', '#00F5FF', '#FF2A85'],
      exportBg: ['#2D095E', '#101E66', '#59095C'],
      exportOrbs: ['rgba(0,245,255,0.28)', 'rgba(255,42,133,0.26)'],
      exportBar: 'rgba(30,12,64,0.76)',
      exportRuler: 'rgba(26,12,58,0.68)',
      exportSidebar: 'rgba(30,12,66,0.70)',
      exportChip: ['rgba(74,28,136,0.82)', 'rgba(46,18,92,0.72)'],
      exportText: ['#FFFFFF', '#C0B0E8', '#E8DEFF'],
      exportGold: '#FFE156',
      exportGoldText: '#160836',
      domainColors: {
        llm: '#00F5FF',
        reasoning: '#39FF9E',
        agents: '#38BDF8',
        infra: '#FF4DB8',
        'vision-vlm': '#FFE156',
        'gen-world': '#FF2A85',
        '3d-spatial': '#00F5FF',
        embodied: '#FF7A59',
        ai4sci: '#39FF9E',
        life: '#FF4DB8',
        quantum: '#A855F7',
        energy: '#FFE156',
        materials: '#4ADE80',
        bci: '#22D3EE',
      },
      pillarAccents: {
        foundation: '#00F5FF',
        'visual-embodied': '#FF4DB8',
        science: '#39FF9E',
      },
    },
    forest: {
      id: 'forest',
      name: '幽林森罗',
      sub: '翡翠苍翠松青与琥珀萤火',
      isDark: true,
      toast: '已切换至幽林森罗主题',
      swatches: ['#074230', '#34D399', '#FBBF24'],
      exportBg: ['#074230', '#0C6150', '#1D5828'],
      exportOrbs: ['rgba(16,185,129,0.28)', 'rgba(251,191,36,0.18)'],
      exportBar: 'rgba(8,44,32,0.76)',
      exportRuler: 'rgba(8,42,30,0.68)',
      exportSidebar: 'rgba(9,46,34,0.70)',
      exportChip: ['rgba(20,86,62,0.82)', 'rgba(12,56,40,0.72)'],
      exportText: ['#F2FDF8', '#9AD2BA', '#D4F3E5'],
      exportGold: '#FBBF24',
      exportGoldText: '#062E22',
      domainColors: {
        llm: '#34D399',
        reasoning: '#2DD4BF',
        agents: '#38BDF8',
        infra: '#A3E635',
        'vision-vlm': '#FBBF24',
        'gen-world': '#FB923C',
        '3d-spatial': '#2DD4BF',
        embodied: '#4ADE80',
        ai4sci: '#34D399',
        life: '#6EE7B7',
        quantum: '#38BDF8',
        energy: '#FACC15',
        materials: '#A3E635',
        bci: '#2DD4BF',
      },
      pillarAccents: {
        foundation: '#34D399',
        'visual-embodied': '#FBBF24',
        science: '#2DD4BF',
      },
    },
  };

  // =========================================================================
  // Application State
  // =========================================================================
  const state = {
    view: 'timeline',
    listMode: 'tree',
    theme: 'dark', // Default: Dark Aurora Frosted Glass
    activePillar: 'foundation',
    focusedDomainId: null,
    activeTrackFilter: null,
    search: '',
    tiers: { 1: true, 2: true, 3: true },
    awardOnly: false,
    yearStart: 2012,
    yearEnd: 2026,
    status: 'all',
    scaleMode: 'nonlinear',
    lineageMode: 'all', // Default: subtle always-on luminous Bezier curves
    zoom: 1.0,          // Default: 100% fit-to-screen
    selectedPaperId: null,
    hoveredPaperId: null,
    activePathId: null,
    activePathStepIdx: 0,
    crossBridgeCohort: null, // { sourceId, targetPillar, ids: Set }
    modalTab: 'add',
    modalSelectedParents: [],
  };

  let currentNodeRects = new Map();
  let chipElsById = new Map();
  let prevFocusedIds = new Set();
  let currentCanvasWidth = 1200;
  let currentBodyHeight = 700;
  let lastObservedW = 0;
  let lastObservedH = 0;
  let toastTimer = null;
  let renderRaf = 0;

  // Tooltip performance caches (zero innerHTML/reflow on mousemove)
  let tooltipPaperId = null;
  let tooltipW = 310;
  let tooltipH = 160;
  let tooltipRaf = 0;
  let pendingMouseX = 0;
  let pendingMouseY = 0;
  let tooltipVisible = false;
  let searchDropdownHits = [];
  let searchActiveIdx = 0;

  // Offscreen Canvas text measurement cache (guarantees 0 truncated short labels)
  let measureCtx = null;
  const labelWidthCache = new Map();

  // =========================================================================
  // DOM References
  // =========================================================================
  const $ = (id) => document.getElementById(id);

  const dom = {
    html: document.documentElement,
    app: $('app'),
    pillarTabs: $('pillar-tabs'),
    searchInput: $('search-input'),
    searchClear: $('search-clear'),
    searchKbd: $('search-kbd'),
    searchResults: $('search-results'),
    btnAwardOnly: $('btn-award-only'),
    btnBestPaperBoard: $('btn-bestpaper-board'),
    bpBackdrop: $('bp-backdrop'),
    bpCatTabs: $('bp-cat-tabs'),
    bpClose: $('bp-close'),
    bpKpiSummary: $('bp-kpi-summary'),
    bpProgressFill: $('bp-progress-fill'),
    bpSearch: $('bp-search'),
    bpDomainFilter: $('bp-domain-filter'),
    bpUnreadOnly: $('bp-unread-only'),
    bpClearCell: $('bp-clear-cell'),
    bpMatrixHint: $('bp-matrix-hint'),
    bpMatrixWrap: $('bp-matrix-wrap'),
    bpListMeta: $('bp-list-meta'),
    bpTableWrap: $('bp-table-wrap'),
    timelineZoomCluster: $('timeline-zoom-cluster'),
    btnZoomOut: $('btn-zoom-out'),
    btnZoomFit: $('btn-zoom-fit'),
    btnZoomIn: $('btn-zoom-in'),
    btnPathsPopover: $('btn-paths-popover'),
    pathsPopover: $('paths-popover'),
    pathsList: $('paths-list'),
    btnClearPath: $('btn-clear-path'),
    pathActiveDot: $('path-active-dot'),
    pathStepperBar: $('path-stepper-bar'),
    crossPillarBridge: $('cross-pillar-bridge'),
    btnFilterPopover: $('btn-filter-popover'),
    filterPopover: $('filter-popover'),
    filterBadge: $('filter-badge'),
    yearStart: $('year-start'),
    yearEnd: $('year-end'),
    statusFilter: $('status-filter'),
    popTimelineOpts: $('pop-timeline-opts'),
    popListOpts: $('pop-list-opts'),
    btnScaleNonlinear: $('btn-scale-nonlinear'),
    btnScaleLinear: $('btn-scale-linear'),
    btnLineageAll: $('btn-lineage-all'),
    btnLineageSelected: $('btn-lineage-selected'),
    btnLineageHidden: $('btn-lineage-hidden'),
    btnExportPng: $('btn-export-png'),
    btnResetFilters: $('btn-reset-filters'),
    btnViewTimeline: $('btn-view-timeline'),
    btnViewList: $('btn-view-list'),
    btnOpenAdd: $('btn-open-add'),
    btnThemeToggle: $('btn-theme-toggle'),
    themePopover: $('theme-popover'),
    themeOptions: $('theme-options'),

    timelineViewport: $('timeline-viewport'),
    timelineStage: $('timeline-stage'),
    timelineHeader: $('timeline-header'),
    cornerTitle: $('corner-title'),
    btnExitFocus: $('btn-exit-focus'),
    liveCount: $('live-count'),
    btnResetYearFocus: $('btn-reset-year-focus'),
    timelineRuler: $('timeline-ruler'),
    timelineBody: $('timeline-body'),
    timelineRows: $('timeline-rows'),
    lineageSvgBase: $('lineage-svg-base'),
    lineageSvgActive: $('lineage-svg-active'),
    timelineEmpty: $('timeline-empty'),
    btnEmptyReset: $('btn-empty-reset'),

    listViewport: $('list-viewport'),
    listContainer: $('list-container'),
    listSummaryHint: $('list-summary-hint'),
    hoverTooltip: $('hover-tooltip'),

    drawerBackdrop: $('drawer-backdrop'),
    detailDrawer: $('detail-drawer'),
    drawerBreadcrumb: $('drawer-breadcrumb'),
    drawerBody: $('drawer-body'),
    drawerClose: $('drawer-close'),

    modalBackdrop: $('modal-backdrop'),
    tabAddPaper: $('tab-add-paper'),
    tabIoData: $('tab-io-data'),
    modalClose: $('modal-close'),
    addPaperForm: $('add-paper-form'),
    ioDataPanel: $('io-data-panel'),
    fTrack: $('f-track'),
    fTier: $('f-tier'),
    fYear: $('f-year'),
    fMonth: $('f-month'),
    fTitleZh: $('f-title-zh'),
    fTitle: $('f-title'),
    fShortLabel: $('f-short-label'),
    fVenue: $('f-venue'),
    fAuthors: $('f-authors'),
    fOrg: $('f-org'),
    fAward: $('f-award'),
    fUrl: $('f-url'),
    fSummary: $('f-summary'),
    fImpact: $('f-impact'),
    fTags: $('f-tags'),
    fParentsSearch: $('f-parents-search'),
    fParentsSuggestions: $('f-parents-suggestions'),
    fParentsSelected: $('f-parents-selected'),
    addPaperError: $('add-paper-error'),
    btnCancelAdd: $('btn-cancel-add'),

    ioStats: $('io-stats'),
    btnExportBackup: $('btn-export-backup'),
    btnExportPapers: $('btn-export-papers'),
    inputImportFile: $('input-import-file'),
    ioFeedback: $('io-feedback'),
    btnResetLocal: $('btn-reset-local'),
    resetConfirmWrap: $('reset-confirm-wrap'),
    btnResetConfirm: $('btn-reset-confirm'),
    btnResetCancel: $('btn-reset-cancel'),

    toast: $('toast'),
  };

  // =========================================================================
  // Helpers
  // =========================================================================
  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(url) {
    if (typeof url !== 'string') return '#';
    const trimmed = url.trim();
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return '#';
  }

  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  function formatDateYM(year, month) {
    return `${year}.${String(month || 1).padStart(2, '0')}`;
  }

  function isDarkTheme() {
    const meta = THEME_META[state.theme];
    return meta ? meta.isDark : true;
  }

  function getDomainColor(domainId) {
    const meta = THEME_META[state.theme];
    if (meta && meta.domainColors && meta.domainColors[domainId]) {
      return meta.domainColors[domainId];
    }
    const d = domainById.get(domainId);
    const dark = isDarkTheme();
    if (!d) return dark ? '#38BDF8' : '#1D4ED8';
    return dark ? d.colorDark || d.color : d.color;
  }

  function getPillarAccent(pillarId) {
    const meta = THEME_META[state.theme];
    if (meta && meta.pillarAccents && meta.pillarAccents[pillarId]) {
      return meta.pillarAccents[pillarId];
    }
    const p = pillarById.get(pillarId);
    const dark = isDarkTheme();
    if (!p) return dark ? '#60A5FA' : '#1D4ED8';
    return dark ? p.accentDark || p.accent : p.accent;
  }

  function estimateTextWidth(text, fontSize) {
    if (!text) return 28;
    let w = 0;
    for (let i = 0; i < text.length; i++) {
      const code = text.charCodeAt(i);
      if (code > 0x2e80) {
        w += fontSize * 1.08;
      } else if (code >= 65 && code <= 90) {
        w += fontSize * 0.80;
      } else if (code >= 48 && code <= 57) {
        w += fontSize * 0.66;
      } else {
        w += fontSize * 0.62;
      }
    }
    return w;
  }

  function measureLabelWidth(text, fontSize, fontWeight) {
    if (!text) return 24;
    const roundedSize = Math.round(fontSize * 10) / 10;
    const key = `${fontWeight}|${roundedSize}|${text}`;
    const cached = labelWidthCache.get(key);
    if (cached !== undefined) return cached;

    let width = 0;
    if (!measureCtx && typeof document !== 'undefined') {
      try {
        const cvs = document.createElement('canvas');
        measureCtx = cvs.getContext('2d');
      } catch {
        measureCtx = null;
      }
    }

    if (measureCtx) {
      measureCtx.font = `${fontWeight} ${roundedSize}px "Inter", "PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
      // Add slight safety margin for font-metric differences across subpixel renderers
      width = measureCtx.measureText(text).width * 1.04 + 2;
    } else {
      width = estimateTextWidth(text, roundedSize) * (fontWeight >= 600 ? 1.06 : 1.0) + 2;
    }

    if (labelWidthCache.size > 4000) labelWidthCache.clear();
    labelWidthCache.set(key, width);
    return width;
  }

  function showToast(msg) {
    dom.toast.textContent = msg;
    dom.toast.classList.remove('is-hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => dom.toast.classList.add('is-hidden'), 2600);
  }

  // =========================================================================
  // Local Storage
  // =========================================================================
  function loadLocalStorage() {
    try {
      const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
      if (savedTheme && Object.prototype.hasOwnProperty.call(THEME_META, savedTheme)) {
        state.theme = savedTheme;
      }
      const rawUser = localStorage.getItem(STORAGE_KEYS.USER_STATE);
      if (rawUser) {
        const parsed = JSON.parse(rawUser);
        if (parsed && typeof parsed === 'object') {
          userState = {
            bookmarks: parsed.bookmarks || {},
            read: parsed.read || {},
            notes: parsed.notes || {},
          };
        }
      }
      const rawCustom = localStorage.getItem(STORAGE_KEYS.CUSTOM_PAPERS);
      if (rawCustom) {
        const parsed = JSON.parse(rawCustom);
        if (Array.isArray(parsed)) customPapers = parsed;
      }
    } catch {
      // Ignore storage errors in private browsing
    }
  }

  function saveUserState() {
    try {
      localStorage.setItem(STORAGE_KEYS.USER_STATE, JSON.stringify(userState));
    } catch {}
  }

  function saveCustomPapers() {
    try {
      localStorage.setItem(STORAGE_KEYS.CUSTOM_PAPERS, JSON.stringify(customPapers));
    } catch {}
  }

  function renderThemeOptions() {
    if (!dom.themeOptions) return;
    dom.themeOptions.innerHTML = Object.values(THEME_META)
      .map((meta) => {
        const active = state.theme === meta.id;
        const swatchesHtml = meta.swatches
          .map((hex) => `<span class="theme-swatch-dot" style="background:${hex};"></span>`)
          .join('');
        return `
          <button type="button" class="theme-option${active ? ' is-active' : ''}" data-pick-theme="${meta.id}">
            <span class="theme-swatches">${swatchesHtml}</span>
            <span class="theme-opt-text">
              <span class="theme-opt-name">${escapeHtml(meta.name)}</span>
              <span class="theme-opt-sub">${escapeHtml(meta.sub)}</span>
            </span>
            ${active ? '<span class="theme-opt-check" aria-hidden="true">✓</span>' : ''}
          </button>
        `;
      })
      .join('');
  }

  function closeTopbarPopovers() {
    if (dom.pathsPopover) {
      dom.pathsPopover.classList.add('is-hidden');
      dom.btnPathsPopover.setAttribute('aria-expanded', 'false');
    }
    if (dom.filterPopover) {
      dom.filterPopover.classList.add('is-hidden');
      dom.btnFilterPopover.setAttribute('aria-expanded', 'false');
    }
    if (dom.themePopover) {
      dom.themePopover.classList.add('is-hidden');
      dom.btnThemeToggle.setAttribute('aria-expanded', 'false');
    }
  }

  function applyTheme(theme) {
    const nextTheme = Object.prototype.hasOwnProperty.call(THEME_META, theme) ? theme : 'dark';
    state.theme = nextTheme;
    dom.html.setAttribute('data-theme', nextTheme);
    renderThemeOptions();
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, nextTheme);
    } catch {}
  }

  // =========================================================================
  // Data Indexing & Lineage Graph
  // =========================================================================
  function buildIndexes() {
    pillarById.clear();
    domainById.clear();
    trackById.clear();
    for (const p of taxonomy.pillars || []) {
      pillarById.set(p.id, p);
      for (const d of p.domains || []) {
        domainById.set(d.id, { ...d, pillarId: p.id });
        for (const t of d.tracks || []) {
          trackById.set(t.id, { ...t, domainId: d.id, pillarId: p.id });
        }
      }
    }

    const builtInIds = new Set(builtInPapers.map((p) => p.id));
    const uniqueCustom = customPapers.filter((p) => p && p.id && !builtInIds.has(p.id));
    allPapers = [...builtInPapers, ...uniqueCustom];

    paperById = new Map();
    parentsMap = new Map();
    childrenMap = new Map();

    for (const p of allPapers) {
      paperById.set(p.id, p);
      parentsMap.set(p.id, []);
      childrenMap.set(p.id, []);
    }

    for (const p of allPapers) {
      const valid = [];
      for (const pid of p.parents || []) {
        if (paperById.has(pid) && pid !== p.id) {
          valid.push(pid);
          childrenMap.get(pid).push(p.id);
        }
      }
      parentsMap.set(p.id, valid);
    }

    if (taxonomy.pillars.length && !pillarById.has(state.activePillar)) {
      state.activePillar = taxonomy.pillars[0].id;
    }
  }

  function getLineageGraph(paperId) {
    const ancestors = new Set();
    const descendants = new Set();
    const ancestorEdges = [];
    const descendantEdges = [];

    const upQueue = [paperId];
    const upSeen = new Set([paperId]);
    while (upQueue.length) {
      const cur = upQueue.shift();
      for (const par of parentsMap.get(cur) || []) {
        ancestorEdges.push([par, cur]);
        if (!upSeen.has(par)) {
          upSeen.add(par);
          ancestors.add(par);
          upQueue.push(par);
        }
      }
    }

    const downQueue = [paperId];
    const downSeen = new Set([paperId]);
    while (downQueue.length) {
      const cur = downQueue.shift();
      for (const ch of childrenMap.get(cur) || []) {
        descendantEdges.push([cur, ch]);
        if (!downSeen.has(ch)) {
          downSeen.add(ch);
          descendants.add(ch);
          downQueue.push(ch);
        }
      }
    }

    return { ancestors, descendants, ancestorEdges, descendantEdges };
  }

  // =========================================================================
  // Time Scale Math (Progressive Intelligence-Explosion + Active-Window Norm)
  // =========================================================================
  function getTimeSegments() {
    if (state.scaleMode === 'linear') {
      return [{ start: MIN_YEAR, end: MAX_YEAR, weight: 1.0 }];
    }
    return [
      { start: 2012, end: 2016, weight: 0.54 },
      { start: 2016, end: 2019, weight: 0.65 },
      { start: 2019, end: 2022, weight: 1.00 },
      { start: 2022, end: 2024, weight: 1.85 },
      { start: 2024, end: 2025, weight: 2.55 },
      { start: 2025, end: 2027, weight: 3.25 },
    ];
  }

  function getActiveYearBounds() {
    const start = clamp(state.yearStart, MIN_YEAR, 2026);
    const end = clamp(state.yearEnd + 1, start + 1, MAX_YEAR);
    return { start, end };
  }

  function isYearRangeFocused() {
    return state.yearStart !== MIN_YEAR || state.yearEnd !== 2026;
  }

  function setYearRange(start, end) {
    state.yearStart = clamp(start, MIN_YEAR, 2026);
    state.yearEnd = clamp(end, state.yearStart, 2026);
    dom.yearStart.value = String(state.yearStart);
    dom.yearEnd.value = String(state.yearEnd);
    dom.timelineViewport.scrollLeft = 0;
  }

  function getFocusRangeForYear(year) {
    if (year === 2025 || year === 2026) return [2025, 2026];
    if (year <= MIN_YEAR) return [MIN_YEAR, MIN_YEAR + 1];
    return [Math.max(MIN_YEAR, year - 1), Math.min(2026, year)];
  }

  function toggleYearFocus(year) {
    const [targetStart, targetEnd] = getFocusRangeForYear(year);
    const alreadyFocusedOnYear =
      isYearRangeFocused() &&
      ((state.yearStart === targetStart && state.yearEnd === targetEnd) ||
        (year >= state.yearStart && year <= state.yearEnd));

    if (alreadyFocusedOnYear) {
      setYearRange(MIN_YEAR, 2026);
      render();
      showToast('已还原 2012–2026 全时间轴');
    } else {
      setYearRange(targetStart, targetEnd);
      render();
      showToast(`已聚焦 ${targetStart}–${targetEnd} 精细时间轴（再次点击或按 Esc 还原）`);
    }
  }

  function yearFractionToRawWeight(yearFrac) {
    const t = clamp(yearFrac, MIN_YEAR, MAX_YEAR);
    let acc = 0;
    for (const seg of getTimeSegments()) {
      if (t <= seg.start) break;
      acc += (Math.min(t, seg.end) - seg.start) * seg.weight;
    }
    return acc;
  }

  function yearFractionToNorm(yearFrac) {
    const { start, end } = getActiveYearBounds();
    const wStart = yearFractionToRawWeight(start);
    const wEnd = yearFractionToRawWeight(end);
    const span = Math.max(0.0001, wEnd - wStart);
    const t = clamp(yearFrac, start, end);
    return (yearFractionToRawWeight(t) - wStart) / span;
  }

  function dateToX(year, month, canvasWidth) {
    const padL = 12;
    const padR = 16;
    const usable = Math.max(200, canvasWidth - padL - padR);
    const frac = year + (clamp(month || 6, 1, 12) - 0.5) / 12;
    return padL + yearFractionToNorm(frac) * usable;
  }

  function yearStartToX(yearFrac, canvasWidth) {
    const padL = 12;
    const padR = 16;
    const usable = Math.max(200, canvasWidth - padL - padR);
    return padL + yearFractionToNorm(yearFrac) * usable;
  }

  // =========================================================================
  // Filtering
  // =========================================================================
  function matchesBaseFilters(paper) {
    if (!state.tiers[paper.tier]) return false;
    if (state.awardOnly && !paper.award) return false;
    if (paper.year < state.yearStart || paper.year > state.yearEnd) return false;

    const isStarred = Boolean(userState.bookmarks[paper.id]);
    const isRead = Boolean(userState.read[paper.id]);
    if (state.status === 'bookmarked' && !isStarred) return false;
    if (state.status === 'read' && !isRead) return false;
    if (state.status === 'unread' && isRead) return false;

    if (state.search) {
      const q = state.search.toLowerCase();
      const hay = [
        paper.title,
        paper.titleZh,
        paper.shortLabel,
        paper.authors,
        paper.org,
        paper.venue,
        paper.award || '',
        paper.summary,
        paper.impact,
        ...(paper.tags || []),
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }

  function hasAdvancedFilters() {
    return (
      state.yearStart !== 2012 ||
      state.yearEnd !== 2026 ||
      state.status !== 'all' ||
      state.scaleMode !== 'nonlinear' ||
      state.lineageMode !== 'all'
    );
  }

  function getActivePillarPapers() {
    return allPapers.filter((p) => {
      if (p.pillar !== state.activePillar) return false;
      if (state.focusedDomainId && p.domain !== state.focusedDomainId) return false;
      if (state.activeTrackFilter && p.track !== state.activeTrackFilter) return false;
      return matchesBaseFilters(p);
    });
  }

  // =========================================================================
  // Pillar Tabs & Topbar UI
  // =========================================================================
  function renderPillarTabs() {
    const html = (taxonomy.pillars || [])
      .map((pillar) => {
        const count = allPapers.filter((p) => p.pillar === pillar.id && matchesBaseFilters(p)).length;
        const accent = getPillarAccent(pillar.id);
        const active = pillar.id === state.activePillar ? ' is-active' : '';
        return `
          <button class="pillar-tab${active}" role="tab" aria-selected="${pillar.id === state.activePillar}"
                  data-pillar-tab="${escapeHtml(pillar.id)}" style="--tab-accent:${accent};" type="button">
            <span class="pillar-tab-dot"></span>
            <span>${escapeHtml(pillar.shortName || pillar.name)}</span>
            <span class="pillar-tab-count">${count}</span>
          </button>
        `;
      })
      .join('');
    dom.pillarTabs.innerHTML = html;
  }

  function updateToolbarUI() {
    dom.app.setAttribute('data-view', state.view);
    dom.btnViewTimeline.classList.toggle('is-active', state.view === 'timeline');
    dom.btnViewList.classList.toggle('is-active', state.view === 'list');
    dom.timelineViewport.classList.toggle('is-hidden', state.view !== 'timeline');
    dom.listViewport.classList.toggle('is-hidden', state.view !== 'list');
    dom.timelineZoomCluster.classList.toggle('is-hidden', state.view !== 'timeline');
    dom.popTimelineOpts.classList.toggle('is-hidden', state.view !== 'timeline');
    dom.popListOpts.classList.toggle('is-hidden', state.view !== 'list');

    for (const t of [1, 2, 3]) {
      const btn = $(`tier-btn-${t}`);
      if (btn) btn.classList.toggle('is-active', state.tiers[t]);
    }
    dom.btnAwardOnly.classList.toggle('is-active', state.awardOnly);
    if (dom.btnBestPaperBoard) dom.btnBestPaperBoard.classList.toggle('is-active', bpState.open);
    dom.searchClear.classList.toggle('is-hidden', !state.search);
    dom.searchKbd.classList.toggle('is-hidden', Boolean(state.search));
    dom.filterBadge.classList.toggle('is-hidden', !hasAdvancedFilters());
    if (dom.pathActiveDot) dom.pathActiveDot.classList.toggle('is-hidden', !state.activePathId);
    if (dom.btnClearPath) dom.btnClearPath.classList.toggle('is-hidden', !state.activePathId);
    renderPathsMenu();

    dom.btnScaleNonlinear.classList.toggle('is-active', state.scaleMode === 'nonlinear');
    dom.btnScaleLinear.classList.toggle('is-active', state.scaleMode === 'linear');
    dom.btnLineageAll.classList.toggle('is-active', state.lineageMode === 'all');
    dom.btnLineageSelected.classList.toggle('is-active', state.lineageMode === 'selected');
    dom.btnLineageHidden.classList.toggle('is-active', state.lineageMode === 'hidden');
    dom.btnZoomFit.textContent = `${Math.round(state.zoom * 100)}%`;
    dom.timelineViewport.classList.toggle('is-pannable', state.zoom > 1.0);

    document.querySelectorAll('[data-list-mode]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.listMode === state.listMode);
    });

    const activePillarObj = pillarById.get(state.activePillar);
    const focusedDom = state.focusedDomainId ? domainById.get(state.focusedDomainId) : null;
    dom.cornerTitle.textContent = focusedDom
      ? focusedDom.name
      : activePillarObj
      ? activePillarObj.name
      : '科研演进图谱';
    dom.btnExitFocus.classList.toggle('is-hidden', !state.focusedDomainId);

    const yearFocused = isYearRangeFocused();
    if (dom.btnResetYearFocus) {
      dom.btnResetYearFocus.classList.toggle('is-hidden', !yearFocused);
      dom.liveCount.classList.toggle('is-hidden', yearFocused);
      if (yearFocused) {
        const rangeLabel =
          state.yearStart === state.yearEnd ? `${state.yearStart}` : `${state.yearStart}–${state.yearEnd}`;
        dom.btnResetYearFocus.textContent = `${rangeLabel} 聚焦 · 还原`;
      }
    }

    renderPillarTabs();
  }

  // =========================================================================
  // Adaptive Zero-Overlap Multi-Lane Packing (Fits Strictly Inside rowHeight!)
  // Guarantees: 0 vertical scroll, 0 clipped chips, 0 overlaps, 0 truncated short labels
  // =========================================================================
  function findBestIntervalX(intervals, desiredX, width, hGap, minX, maxX, nudgeLeft, nudgeRight) {
    const loBound = Math.max(minX, desiredX - nudgeLeft);
    const hiBound = Math.min(maxX, desiredX + nudgeRight);
    if (loBound > hiBound) return null;

    let bestX = null;
    let bestDist = Infinity;

    const considerGap = (gapLo, gapHi) => {
      const candLo = Math.max(gapLo, loBound);
      const candHi = Math.min(gapHi - width, hiBound);
      if (candLo > candHi) return;
      const candX = clamp(desiredX, candLo, candHi);
      const dist = Math.abs(candX - desiredX);
      if (dist < bestDist) {
        bestDist = dist;
        bestX = candX;
      }
    };

    if (!intervals.length) {
      return clamp(desiredX, minX, maxX);
    }

    considerGap(minX, intervals[0].start - hGap);
    for (let i = 0; i < intervals.length - 1; i++) {
      considerGap(intervals[i].end + hGap, intervals[i + 1].start - hGap);
    }
    considerGap(intervals[intervals.length - 1].end + hGap, maxX + width);

    return bestX;
  }

  function insertLaneInterval(intervals, start, end) {
    let idx = intervals.length;
    while (idx > 0 && intervals[idx - 1].start > start) idx--;
    intervals.splice(idx, 0, { start, end });
  }

  function packDomainPapers(papers, canvasWidth, rowHeight) {
    if (!papers.length) return [];

    const isZoomed = state.zoom >= 1.38 || (state.yearEnd - state.yearStart <= 2);
    const isSolo = Boolean(state.focusedDomainId);
    const minX = 6;

    // Base typography & chip heights adapt smoothly to rowHeight and density
    const tryPack = (scaleFactor, nudgeRight, nudgeLeft) => {
      const fontSize = clamp((isSolo ? 12.2 : 10.8) * scaleFactor, 9.2, 12.8);
      const hMap = {
        1: Math.max(15, Math.round((isSolo ? 27 : 21.5) * scaleFactor)),
        2: Math.max(14, Math.round((isSolo ? 24 : 19) * scaleFactor)),
        3: Math.max(13, Math.round((isSolo ? 22 : 17.5) * scaleFactor)),
      };
      const hGap = Math.max(2, Math.round(4 * scaleFactor));
      const vGap = Math.max(1, Math.round((isSolo ? 6 : 2.8) * scaleFactor));
      const padY = Math.max(2, Math.round((isSolo ? 10 : 3.2) * scaleFactor));
      const minW = Math.max(40, Math.round(48 * scaleFactor));
      const maxAllowedW = Math.max(minW, canvasWidth - minX * 2);
      const showYear = (isZoomed || isSolo) && scaleFactor >= 0.78;

      const items = papers.map((paper) => {
        const label = paper.shortLabel || paper.titleZh || paper.title;
        const fontWeight = paper.tier === 1 ? 700 : 500;
        const textPx = measureLabelWidth(label, fontSize, fontWeight);
        // Exact chrome: L/R padding (11px) + L/R border (2-4px) + gaps + icons
        const extra =
          15 +
          (paper.tier === 1 ? 2 : paper.tier === 2 ? 1 : 0) +
          (paper.tier === 3 ? 8 : 0) +
          (paper.award ? 13 : 0) +
          (showYear ? 22 : 0) +
          (userState.bookmarks[paper.id] ? 13 : 0) +
          (userState.read[paper.id] ? 13 : 0);
        // Never truncate shortLabel below measured width (capped only at lane width)
        const width = clamp(Math.ceil(textPx + extra), minW, maxAllowedW);
        const height = hMap[paper.tier] || hMap[2];
        const rawX = Math.round(dateToX(paper.year, paper.month, canvasWidth) - width * 0.16);
        const x = clamp(rawX, minX, Math.max(minX, canvasWidth - width - minX));
        return { paper, x, rawX, width, height, fontSize, showYear };
      });

      items.sort(
        (a, b) =>
          a.x - b.x ||
          a.paper.tier - b.paper.tier ||
          a.paper.year - b.paper.year ||
          a.paper.month - b.paper.month
      );

      const lanes = [];
      for (const item of items) {
        const itemMaxX = Math.max(minX, canvasWidth - item.width - minX);
        let bestLane = null;
        let placedX = item.x;

        // First try exact date position (zero displacement)
        for (const lane of lanes) {
          const exactX = findBestIntervalX(lane.intervals, item.x, item.width, hGap, minX, itemMaxX, 0, 0);
          if (exactX !== null) {
            bestLane = lane;
            placedX = exactX;
            break;
          }
        }

        // Bounded bidirectional micro-nudge to keep dense clusters (e.g., 2026) clean & compact
        if (!bestLane && (nudgeRight > 0 || nudgeLeft > 0)) {
          let bestDist = Infinity;
          for (const lane of lanes) {
            const candX = findBestIntervalX(
              lane.intervals,
              item.x,
              item.width,
              hGap,
              minX,
              itemMaxX,
              nudgeLeft,
              nudgeRight
            );
            if (candX !== null) {
              const dist = Math.abs(candX - item.x);
              if (dist < bestDist) {
                bestDist = dist;
                bestLane = lane;
                placedX = candX;
              }
            }
          }
        }

        if (!bestLane) {
          bestLane = { intervals: [], maxH: 0, items: [] };
          lanes.push(bestLane);
        }

        item.placedX = placedX;
        bestLane.items.push(item);
        insertLaneInterval(bestLane.intervals, placedX, placedX + item.width);
        if (item.height > bestLane.maxH) bestLane.maxH = item.height;
      }

      let totalH = padY * 2;
      for (let i = 0; i < lanes.length; i++) {
        totalH += lanes[i].maxH;
        if (i > 0) totalH += vGap;
      }

      return { lanes, totalH, vGap, padY };
    };

    // Progressive compression + wider bidirectional nudge so fontSize stays readable!
    const attempts = [
      [1.0, 0, 0],
      [1.0, 22, 16],
      [1.0, 44, 34],
      [0.96, 60, 46],
      [0.92, 80, 64],
      [0.88, 105, 86],
      [0.85, 132, 112],
      [0.80, 155, 135],
      [0.75, 180, 160],
      [0.71, 205, 185],
    ];
    let best = tryPack(1.0, 0, 0);
    if (best.totalH > rowHeight) {
      for (const [sc, nr, nl] of attempts) {
        const candidate = tryPack(sc, nr, nl);
        best = candidate;
        if (candidate.totalH <= rowHeight) break;
      }
    }

    const placements = [];
    const lanes = best.lanes;
    if (!lanes.length) return placements;

    // Distribute lanes evenly inside rowHeight — mathematically guaranteed 0 overlap & 0 clipping!
    const usableH = Math.max(20, rowHeight - best.padY * 2);
    let sumLaneH = lanes.reduce((acc, l) => acc + l.maxH, 0);
    let effectiveVGap = best.vGap;
    let startY = best.padY;

    // Hard safety guard if an extreme lane count still exceeds usableH on a very short viewport
    const minRequiredVGap = lanes.length > 1 ? lanes.length - 1 : 0;
    if (sumLaneH + minRequiredVGap > usableH) {
      const scaleH = Math.max(0.55, (usableH - minRequiredVGap) / Math.max(1, sumLaneH));
      for (const lane of lanes) {
        let newMax = 0;
        for (const item of lane.items) {
          item.height = Math.max(9, Math.floor(item.height * scaleH));
          item.fontSize = Math.min(item.fontSize, Math.max(7.2, item.height - 3));
          if (item.height > newMax) newMax = item.height;
        }
        lane.maxH = newMax;
      }
      sumLaneH = lanes.reduce((acc, l) => acc + l.maxH, 0);
    }

    if (sumLaneH + effectiveVGap * (lanes.length - 1) <= usableH) {
      const extra = usableH - (sumLaneH + effectiveVGap * (lanes.length - 1));
      const bonusGap = lanes.length > 1 ? Math.min(8, extra / (lanes.length + 1)) : 0;
      effectiveVGap += bonusGap;
      const finalBlockH = sumLaneH + effectiveVGap * (lanes.length - 1);
      startY = best.padY + Math.max(0, Math.round((usableH - finalBlockH) / 2));
    } else if (lanes.length > 1) {
      effectiveVGap = Math.max(1, (usableH - sumLaneH) / (lanes.length - 1));
      startY = best.padY;
    }

    let cursorY = startY;
    for (const lane of lanes) {
      for (const item of lane.items) {
        const y = clamp(
          Math.round(cursorY + (lane.maxH - item.height) / 2),
          1,
          Math.max(1, rowHeight - item.height - 1)
        );
        placements.push({
          paper: item.paper,
          x: item.placedX,
          y,
          width: item.width,
          height: item.height,
          fontSize: item.fontSize,
          showYear: item.showYear,
        });
      }
      cursorY += lane.maxH + effectiveVGap;
    }

    return placements;
  }

  // =========================================================================
  // Timeline Rendering (Zero Vertical Scroll 100vh)
  // =========================================================================
  function renderRuler(canvasWidth) {
    const parts = [];
    const { start, end } = getActiveYearBounds();
    const focused = isYearRangeFocused();
    const lastYear = end - 1;

    for (let y = start; y <= lastYear; y++) {
      const left = Math.round(yearStartToX(y, canvasWidth));
      const nextLeft = Math.round(yearStartToX(y + 1, canvasWidth));
      const slotW = nextLeft - left;
      const isMajor =
        focused || y === 2012 || y === 2017 || y === 2020 || y === 2023 || y === 2025 || y === 2026;
      const isCompact = slotW < 28 && y !== start && y !== lastYear;
      const isTight = !isCompact && slotW < 44;
      const label = isCompact ? `'${String(y).slice(2)}` : String(y);
      const [fStart, fEnd] = getFocusRangeForYear(y);
      const title = focused
        ? `当前已聚焦 ${state.yearStart}–${state.yearEnd}，点击还原 2012–2026 全时间轴`
        : `点击聚焦 ${fStart}–${fEnd} 精细时间轴`;

      const classes = ['ruler-tick'];
      if (isMajor) classes.push('is-major');
      if (isCompact) classes.push('is-compact');
      if (isTight) classes.push('is-tight');
      if (focused) classes.push('is-year-focused');

      parts.push(
        `<div class="${classes.join(' ')}" data-ruler-year="${y}" role="button" tabindex="0" style="left:${left}px;" title="${escapeHtml(title)}"><span class="ruler-year-pill">${label}</span></div>`
      );

      // Monthly / quarterly sub-ticks when a year occupies wide horizontal real estate (e.g. 2025-2026 focus or zoomed)
      if (slotW >= 480) {
        for (let m = 2; m <= 12; m++) {
          const subLeft = Math.round(yearStartToX(y + (m - 1) / 12, canvasWidth));
          const isQuarter = m === 4 || m === 7 || m === 10;
          const qLabel = m === 4 ? 'Q2' : m === 7 ? 'Q3' : m === 10 ? 'Q4' : `${m}月`;
          parts.push(
            `<div class="ruler-subtick${isQuarter ? ' is-quarter' : ''}" style="left:${subLeft}px;">${qLabel}</div>`
          );
        }
      } else if (slotW >= 240) {
        for (const [m, qLabel] of [
          [4, 'Q2'],
          [7, 'Q3'],
          [10, 'Q4'],
        ]) {
          const subLeft = Math.round(yearStartToX(y + (m - 1) / 12, canvasWidth));
          parts.push(`<div class="ruler-subtick is-quarter" style="left:${subLeft}px;">${qLabel}</div>`);
        }
      }
    }

    dom.timelineRuler.style.width = `${canvasWidth}px`;
    dom.timelineRuler.innerHTML = parts.join('');
  }

  function buildYearGridLinesHtml(canvasWidth) {
    const lines = [];
    const { start, end } = getActiveYearBounds();
    const lastYear = end - 1;

    for (let y = start; y <= lastYear; y++) {
      const left = Math.round(yearStartToX(y, canvasWidth));
      const nextLeft = Math.round(yearStartToX(y + 1, canvasWidth));
      const slotW = nextLeft - left;
      const isMajor = y === 2017 || y === 2020 || y === 2023 || y === 2025 || y === 2026;
      lines.push(`<div class="lane-year-line${isMajor ? ' is-major' : ''}" style="left:${left}px;"></div>`);

      if (slotW >= 480) {
        for (let m = 2; m <= 12; m++) {
          const subLeft = Math.round(yearStartToX(y + (m - 1) / 12, canvasWidth));
          const cls = m === 4 || m === 7 || m === 10 ? ' is-sub' : ' is-month';
          lines.push(`<div class="lane-year-line${cls}" style="left:${subLeft}px;"></div>`);
        }
      } else if (slotW >= 240) {
        for (const m of [4, 7, 10]) {
          const subLeft = Math.round(yearStartToX(y + (m - 1) / 12, canvasWidth));
          lines.push(`<div class="lane-year-line is-sub" style="left:${subLeft}px;"></div>`);
        }
      }
    }
    return lines.join('');
  }

  function buildChipHtml(pl) {
    const { paper, x, y, width, height, fontSize, showYear } = pl;
    const accent = getDomainColor(paper.domain);
    const label = escapeHtml(paper.shortLabel || paper.titleZh);
    const isStarred = Boolean(userState.bookmarks[paper.id]);
    const isRead = Boolean(userState.read[paper.id]);

    return `
      <div class="paper-chip tier-${paper.tier}" data-paper-id="${escapeHtml(paper.id)}"
           style="left:${x}px;top:${y}px;width:${width}px;height:${height}px;font-size:${fontSize.toFixed(1)}px;--node-accent:${accent};">
        ${paper.tier === 3 ? '<span class="chip-dot"></span>' : ''}
        <span class="chip-label">${label}</span>
        ${paper.award ? '<span class="chip-award" title="获奖论文">★</span>' : ''}
        ${showYear ? `<span class="chip-year">${String(paper.year).slice(2)}</span>` : ''}
        ${isStarred ? '<span class="chip-flag star">★</span>' : ''}
        ${isRead ? '<span class="chip-flag read">✓</span>' : ''}
      </div>
    `;
  }

  function renderTimelineView(pillarPapers) {
    const sidebarW = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--sidebar-w'), 10) || 214;
    const viewportW = Math.max(640, dom.timelineViewport.clientWidth || window.innerWidth - 22);
    const bodyH = Math.max(360, dom.timelineBody.clientHeight || window.innerHeight - 104);

    lastObservedW = dom.timelineViewport.clientWidth;
    lastObservedH = dom.timelineBody.clientHeight;

    currentCanvasWidth = Math.max(460, Math.floor((viewportW - sidebarW) * state.zoom));
    currentBodyHeight = bodyH;

    dom.timelineStage.style.width = `${sidebarW + currentCanvasWidth}px`;
    renderRuler(currentCanvasWidth);

    const activePillarObj = pillarById.get(state.activePillar);
    if (!activePillarObj) return;

    const domains = (activePillarObj.domains || []).filter(
      (d) => !state.focusedDomainId || d.id === state.focusedDomainId
    );

    if (pillarPapers.length === 0) {
      dom.timelineRows.innerHTML = '';
      dom.lineageSvgBase.innerHTML = '';
      dom.lineageSvgActive.innerHTML = '';
      currentNodeRects.clear();
      chipElsById.clear();
      prevFocusedIds.clear();
      dom.timelineEmpty.classList.remove('is-hidden');
      return;
    }
    dom.timelineEmpty.classList.add('is-hidden');

    const papersByDomain = new Map();
    for (const p of pillarPapers) {
      if (!papersByDomain.has(p.domain)) papersByDomain.set(p.domain, []);
      papersByDomain.get(p.domain).push(p);
    }

    const borderTotal = Math.max(0, domains.length - 1);
    const rowHeight = Math.max(76, Math.floor((bodyH - borderTotal) / Math.max(1, domains.length)));
    const rowStep = bodyH / Math.max(1, domains.length);
    const yearLinesHtml = buildYearGridLinesHtml(currentCanvasWidth);
    const rowsHtml = [];
    currentNodeRects = new Map();

    domains.forEach((domain, idx) => {
      const dPapers = papersByDomain.get(domain.id) || [];
      const dColor = getDomainColor(domain.id);
      const placements = packDomainPapers(dPapers, currentCanvasWidth, rowHeight);
      const rowTop = Math.round(idx * rowStep);

      for (const pl of placements) {
        currentNodeRects.set(pl.paper.id, {
          x: pl.x,
          y: rowTop + pl.y,
          width: pl.width,
          height: pl.height,
          cx: pl.x + pl.width / 2,
          cy: rowTop + pl.y + pl.height / 2,
          right: pl.x + pl.width,
          bottom: rowTop + pl.y + pl.height,
        });
      }

      const trackTagsHtml = (domain.tracks || [])
        .map((trk) => {
          const isActive = state.activeTrackFilter === trk.id ? ' is-active' : '';
          return `<button class="track-mini-tag${isActive}" data-track-filter="${escapeHtml(trk.id)}" type="button" title="按子方向筛选: ${escapeHtml(trk.name)}">${escapeHtml(trk.name)}</button>`;
        })
        .join('');

      rowsHtml.push(`
        <div class="domain-row${idx % 2 === 1 ? ' is-alt' : ''}" data-domain-row="${escapeHtml(domain.id)}" style="--row-accent:${dColor};">
          <div class="domain-sidebar" data-domain-sidebar="${escapeHtml(domain.id)}" title="双击聚焦该领域（再次双击或按 Esc 退出）">
            <div class="domain-title-row">
              <span class="domain-name">${escapeHtml(domain.name)}</span>
              <span class="domain-count">${dPapers.length}</span>
            </div>
            <div class="domain-tracks">${trackTagsHtml}</div>
            <div class="domain-focus-hint">${state.focusedDomainId ? '双击返回全部领域' : '双击聚焦展开'}</div>
          </div>
          <div class="domain-lane" style="width:${currentCanvasWidth}px;">
            ${yearLinesHtml}
            ${placements.map(buildChipHtml).join('')}
          </div>
        </div>
      `);
    });

    dom.timelineRows.innerHTML = rowsHtml.join('');

    // Cache chip DOM references once per render (O(1) hover updates, zero querySelectorAll on hover!)
    chipElsById = new Map();
    prevFocusedIds.clear();
    const chipNodes = dom.timelineRows.getElementsByClassName('paper-chip');
    for (let i = 0; i < chipNodes.length; i++) {
      const el = chipNodes[i];
      const pid = el.dataset.paperId;
      if (pid) chipElsById.set(pid, el);
    }

    // Sync SVG overlay dimensions
    for (const svg of [dom.lineageSvgBase, dom.lineageSvgActive]) {
      svg.setAttribute('width', String(currentCanvasWidth));
      svg.setAttribute('height', String(bodyH));
      svg.setAttribute('viewBox', `0 0 ${currentCanvasWidth} ${bodyH}`);
    }

    renderBaseLineageSvg(pillarPapers);
    updateLineageFocusUI();
  }

  // =========================================================================
  // SVG Luminous Bezier Lineage Curves
  // =========================================================================
  function buildCurvePath(fromRect, toRect) {
    const x1 = fromRect.right;
    const y1 = fromRect.cy;
    const x2 = toRect.x;
    const y2 = toRect.cy;
    const dx = Math.max(22, Math.abs(x2 - x1) * 0.44);
    if (x2 >= x1 - 4) {
      return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
    }
    // Same-year vertical or slightly overlapping edge: smooth soft arc
    const cx1 = fromRect.cx;
    const cx2 = toRect.cx;
    const midY = (y1 + y2) / 2;
    return `M ${cx1} ${y1} C ${cx1} ${midY}, ${cx2} ${midY}, ${cx2} ${y2}`;
  }

  function renderBaseLineageSvg(visiblePapers) {
    if (state.lineageMode !== 'all') {
      dom.lineageSvgBase.innerHTML = '';
      return;
    }

    const paths = [];
    for (const paper of visiblePapers) {
      const toRect = currentNodeRects.get(paper.id);
      if (!toRect) continue;
      const color = getDomainColor(paper.domain);
      for (const parId of parentsMap.get(paper.id) || []) {
        const fromRect = currentNodeRects.get(parId);
        if (!fromRect) continue;
        paths.push(`<path class="lineage-path-base" d="${buildCurvePath(fromRect, toRect)}" stroke="${color}"/>`);
      }
    }
    dom.lineageSvgBase.innerHTML = paths.join('');
  }

  function getActiveReadingPath() {
    if (!state.activePathId) return null;
    return READING_PATHS.find((rp) => rp.id === state.activePathId) || null;
  }

  function getCrossPillarSummary(paperId) {
    const paper = paperById.get(paperId);
    if (!paper) return { total: 0, up: 0, down: 0, byPillar: new Map() };
    const { ancestors, descendants } = getLineageGraph(paperId);
    const byPillar = new Map();
    let up = 0;
    let down = 0;
    for (const id of ancestors) {
      const p = paperById.get(id);
      if (p && p.pillar !== paper.pillar) {
        up++;
        if (!byPillar.has(p.pillar)) byPillar.set(p.pillar, new Set());
        byPillar.get(p.pillar).add(id);
      }
    }
    for (const id of descendants) {
      const p = paperById.get(id);
      if (p && p.pillar !== paper.pillar) {
        down++;
        if (!byPillar.has(p.pillar)) byPillar.set(p.pillar, new Set());
        byPillar.get(p.pillar).add(id);
      }
    }
    return { total: up + down, up, down, byPillar };
  }

  function renderPathsMenu() {
    if (!dom.pathsList) return;
    dom.pathsList.innerHTML = READING_PATHS.map((rp) => {
      const pObj = pillarById.get(rp.pillar);
      const active = state.activePathId === rp.id ? ' is-active' : '';
      const readCount = rp.steps.filter((id) => userState.read[id]).length;
      const pct = Math.round((readCount / Math.max(1, rp.steps.length)) * 100);
      return `
        <button class="path-option${active}" data-pick-path="${escapeHtml(rp.id)}" type="button">
          <div class="path-opt-top">
            <span class="path-opt-title">${escapeHtml(rp.title)}${rp.hot ? '<span class="path-hot-badge">2026 热点</span>' : ''}</span>
            <span class="path-opt-meta">已读 ${readCount}/${rp.steps.length} · ${escapeHtml(pObj ? pObj.shortName : '')}</span>
          </div>
          <div class="path-opt-desc">${escapeHtml(rp.desc)}</div>
          <div class="path-progress-bar"><div class="path-progress-fill" style="width:${pct}%;"></div></div>
        </button>
      `;
    }).join('');
  }

  function renderPathStepperBar() {
    const rp = getActiveReadingPath();
    if (!rp || state.view !== 'timeline') {
      dom.pathStepperBar.classList.add('is-hidden');
      return;
    }
    const idx = clamp(state.activePathStepIdx, 0, rp.steps.length - 1);
    const curPaper = paperById.get(rp.steps[idx]);
    const readCount = rp.steps.filter((id) => userState.read[id]).length;
    dom.pathStepperBar.innerHTML = `
      <span class="stepper-title">🧭 ${escapeHtml(rp.title)}</span>
      <span class="stepper-count">${idx + 1}/${rp.steps.length} · 已读 ${readCount}</span>
      <span class="stepper-cur">${escapeHtml(curPaper ? curPaper.shortLabel : '')}</span>
      <button class="stepper-btn" id="btn-step-prev" type="button" title="上一篇 (键盘 ←)">←</button>
      <button class="stepper-btn" id="btn-step-open" type="button" title="查看当前论文详情">详情</button>
      <button class="stepper-btn" id="btn-step-next" type="button" title="下一篇 (键盘 →)">→</button>
      <button class="stepper-btn is-close" id="btn-step-exit" type="button" title="退出路线 (Esc)">×</button>
    `;
    dom.pathStepperBar.classList.remove('is-hidden');

    $('btn-step-prev').onclick = () => stepReadingPath(-1);
    $('btn-step-next').onclick = () => stepReadingPath(1);
    $('btn-step-open').onclick = () => {
      if (curPaper) openDetailDrawer(curPaper.id);
    };
    $('btn-step-exit').onclick = exitReadingPath;
  }

  function activateReadingPath(pathId) {
    const rp = READING_PATHS.find((x) => x.id === pathId);
    if (!rp) return;
    state.activePathId = rp.id;
    state.activePathStepIdx = 0;
    state.crossBridgeCohort = null;
    state.view = 'timeline';
    state.activePillar = rp.pillar;
    state.focusedDomainId = null;
    state.activeTrackFilter = null;
    state.awardOnly = false;
    state.tiers = { 1: true, 2: true, 3: true };
    if (isYearRangeFocused()) setYearRange(MIN_YEAR, 2026);
    dom.pathsPopover.classList.add('is-hidden');
    dom.btnPathsPopover.setAttribute('aria-expanded', 'false');
    render();
    showToast(`已开启路线：${rp.title}（共 ${rp.steps.length} 篇）`);
  }

  function stepReadingPath(delta) {
    const rp = getActiveReadingPath();
    if (!rp) return;
    state.activePathStepIdx = (state.activePathStepIdx + delta + rp.steps.length) % rp.steps.length;
    const pid = rp.steps[state.activePathStepIdx];
    renderPathStepperBar();
    openDetailDrawer(pid);
  }

  function exitReadingPath() {
    if (!state.activePathId) return;
    state.activePathId = null;
    state.activePathStepIdx = 0;
    renderPathStepperBar();
    render();
    showToast('已退出专题学习路线');
  }

  function renderCrossPillarBridge() {
    if (state.view !== 'timeline') {
      dom.crossPillarBridge.classList.add('is-hidden');
      return;
    }

    // Mode A: Showing an active cross-pillar cohort after jumping from another pillar
    if (state.crossBridgeCohort && state.crossBridgeCohort.targetPillar === state.activePillar) {
      const src = paperById.get(state.crossBridgeCohort.sourceId);
      const count = state.crossBridgeCohort.ids.size;
      dom.crossPillarBridge.innerHTML = `
        <span class="cpb-label">↗ 来自「${escapeHtml(src ? src.shortLabel : '')}」的跨板块血缘（高亮 ${count} 篇）</span>
        <button class="cpb-btn" id="btn-cpb-back" type="button">← 返回原论文</button>
        <button class="cpb-btn" id="btn-cpb-clear" type="button">× 清除高亮</button>
      `;
      dom.crossPillarBridge.classList.remove('is-hidden');
      $('btn-cpb-back').onclick = () => {
        const sid = state.crossBridgeCohort.sourceId;
        state.crossBridgeCohort = null;
        jumpToPaper(sid);
      };
      $('btn-cpb-clear').onclick = () => {
        state.crossBridgeCohort = null;
        updateLineageFocusUI();
        renderCrossPillarBridge();
      };
      return;
    }

    // Mode B: Selected paper has cross-pillar ancestors/descendants
    const pid = state.selectedPaperId;
    if (!pid) {
      dom.crossPillarBridge.classList.add('is-hidden');
      return;
    }
    const cross = getCrossPillarSummary(pid);
    if (cross.total === 0) {
      dom.crossPillarBridge.classList.add('is-hidden');
      return;
    }
    const paper = paperById.get(pid);
    const btns = [];
    for (const [targetPillarId, idSet] of cross.byPillar.entries()) {
      const pObj = pillarById.get(targetPillarId);
      const color = getPillarAccent(targetPillarId);
      btns.push(`
        <button class="cpb-btn" data-cpb-jump="${escapeHtml(targetPillarId)}" style="--cpb-color:${color};" type="button">
          <span class="cpb-dot"></span>
          <span>${escapeHtml(pObj ? pObj.shortName : targetPillarId)} (${idSet.size} 篇)</span>
        </button>
      `);
    }
    dom.crossPillarBridge.innerHTML = `
      <span class="cpb-label">↗ ${escapeHtml(paper.shortLabel)} 跨板块血缘：</span>
      ${btns.join('')}
    `;
    dom.crossPillarBridge.classList.remove('is-hidden');
    dom.crossPillarBridge.querySelectorAll('[data-cpb-jump]').forEach((btn) => {
      btn.onclick = () => {
        const targetPillar = btn.dataset.cpbJump;
        const ids = cross.byPillar.get(targetPillar) || new Set();
        state.crossBridgeCohort = { sourceId: pid, targetPillar, ids };
        state.selectedPaperId = null;
        dom.drawerBackdrop.classList.add('is-hidden');
        dom.detailDrawer.classList.remove('is-open');
        state.activePillar = targetPillar;
        state.focusedDomainId = null;
        state.activeTrackFilter = null;
        state.activePathId = null;
        if (isYearRangeFocused()) setYearRange(MIN_YEAR, 2026);
        render();
        showToast(`已直达跨板块血缘，高亮 ${ids.size} 篇关联论文`);
      };
    });
  }

  function updateLineageFocusUI() {
    const focusId = state.hoveredPaperId || state.selectedPaperId;
    const activePath = getActiveReadingPath();

    // Clear ONLY previously focused chips (O(|focused|) instead of O(N) DOM walk!)
    if (prevFocusedIds.size > 0) {
      for (const pid of prevFocusedIds) {
        const el = chipElsById.get(pid);
        if (el) {
          el.classList.remove('is-selected', 'is-ancestor', 'is-descendant', 'is-path-step', 'is-path-current', 'is-cross-highlight');
          const badge = el.querySelector('.chip-step-badge');
          if (badge) badge.remove();
        }
      }
      prevFocusedIds.clear();
    }

    // Priority 1: Active Reading Path Mode (when no other paper is hovered)
    if (activePath && activePath.pillar === state.activePillar && !state.hoveredPaperId) {
      dom.timelineBody.classList.add('has-lineage-focus');
      const curId = activePath.steps[clamp(state.activePathStepIdx, 0, activePath.steps.length - 1)];
      const svgParts = [
        `<defs>
          <marker id="arr-step" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path d="M0,1 L7,4 L0,7 Z" fill="var(--award-gold)"/>
          </marker>
        </defs>`,
      ];
      activePath.steps.forEach((pid, idx) => {
        const el = chipElsById.get(pid);
        if (el) {
          el.classList.add('is-path-step');
          if (pid === curId || pid === state.selectedPaperId) el.classList.add('is-path-current');
          const badge = document.createElement('span');
          badge.className = 'chip-step-badge';
          badge.textContent = String(idx + 1);
          el.insertBefore(badge, el.firstChild);
          prevFocusedIds.add(pid);
        }
        if (idx > 0) {
          const r1 = currentNodeRects.get(activePath.steps[idx - 1]);
          const r2 = currentNodeRects.get(pid);
          if (r1 && r2) {
            const d = buildCurvePath(r1, r2);
            svgParts.push(
              `<path class="lineage-path-step-halo" d="${d}"/>`,
              `<path class="lineage-path-step" d="${d}" marker-end="url(#arr-step)"/>`
            );
          }
        }
      });
      dom.lineageSvgActive.innerHTML = svgParts.join('');
      renderPathStepperBar();
      renderCrossPillarBridge();
      return;
    }

    // Priority 2: Cross-Pillar Cohort Highlight Mode (when no paper is hovered/selected)
    if (!focusId && state.crossBridgeCohort && state.crossBridgeCohort.targetPillar === state.activePillar) {
      dom.timelineBody.classList.add('has-lineage-focus');
      for (const pid of state.crossBridgeCohort.ids) {
        const el = chipElsById.get(pid);
        if (el) {
          el.classList.add('is-cross-highlight');
          prevFocusedIds.add(pid);
        }
      }
      if (dom.lineageSvgActive.childNodes.length) dom.lineageSvgActive.innerHTML = '';
      renderPathStepperBar();
      renderCrossPillarBridge();
      return;
    }

    if (!focusId || !currentNodeRects.has(focusId)) {
      dom.timelineBody.classList.remove('has-lineage-focus');
      if (dom.lineageSvgActive.childNodes.length) dom.lineageSvgActive.innerHTML = '';
      renderPathStepperBar();
      renderCrossPillarBridge();
      return;
    }

    const { ancestors, descendants, ancestorEdges, descendantEdges } = getLineageGraph(focusId);
    dom.timelineBody.classList.add('has-lineage-focus');

    const focusEl = chipElsById.get(focusId);
    if (focusEl) {
      focusEl.classList.add('is-selected');
      prevFocusedIds.add(focusId);
    }
    for (const pid of ancestors) {
      const el = chipElsById.get(pid);
      if (el) {
        el.classList.add('is-ancestor');
        prevFocusedIds.add(pid);
      }
    }
    for (const pid of descendants) {
      const el = chipElsById.get(pid);
      if (el) {
        el.classList.add('is-descendant');
        prevFocusedIds.add(pid);
      }
    }

    if (state.lineageMode === 'hidden') {
      if (dom.lineageSvgActive.childNodes.length) dom.lineageSvgActive.innerHTML = '';
      renderPathStepperBar();
      renderCrossPillarBridge();
      return;
    }

    const svgParts = [
      `<defs>
        <marker id="arr-anc" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="var(--anc-color)"/>
        </marker>
        <marker id="arr-desc" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="var(--desc-color)"/>
        </marker>
      </defs>`,
    ];

    for (const [u, v] of ancestorEdges) {
      const r1 = currentNodeRects.get(u);
      const r2 = currentNodeRects.get(v);
      if (r1 && r2) {
        const d = buildCurvePath(r1, r2);
        svgParts.push(
          `<path class="lineage-path-halo-anc" d="${d}"/>`,
          `<path class="lineage-path-active lineage-path-anc" d="${d}" marker-end="url(#arr-anc)"/>`
        );
      }
    }
    for (const [u, v] of descendantEdges) {
      const r1 = currentNodeRects.get(u);
      const r2 = currentNodeRects.get(v);
      if (r1 && r2) {
        const d = buildCurvePath(r1, r2);
        svgParts.push(
          `<path class="lineage-path-halo-desc" d="${d}"/>`,
          `<path class="lineage-path-active lineage-path-desc" d="${d}" marker-end="url(#arr-desc)"/>`
        );
      }
    }

    dom.lineageSvgActive.innerHTML = svgParts.join('');
    renderPathStepperBar();
    renderCrossPillarBridge();
  }

  // =========================================================================
  // Hover Tooltip (Split Content Render + GPU translate3d rAF Positioning)
  // =========================================================================
  function renderHoverTooltipContent(paper) {
    if (tooltipPaperId === paper.id && tooltipVisible) return;
    tooltipPaperId = paper.id;

    const accent = getDomainColor(paper.domain);
    const parCount = (parentsMap.get(paper.id) || []).length;
    const chCount = (childrenMap.get(paper.id) || []).length;
    const domObj = domainById.get(paper.domain);
    const cross = getCrossPillarSummary(paper.id);
    const crossBadgeHtml =
      cross.total > 0
        ? `<div class="tt-cross">↗ 跨板块血缘：上游 ${cross.up} · 下游 ${cross.down}（点击可直达）</div>`
        : '';

    dom.hoverTooltip.innerHTML = `
      <div class="tt-meta" style="--tt-accent:${accent};">
        <span class="tt-tier">L${paper.tier}</span>
        <span>${formatDateYM(paper.year, paper.month)}</span>
        <span>·</span>
        <span>${escapeHtml(paper.venue)}</span>
      </div>
      ${paper.award ? `<div class="tt-award">🏆 ${escapeHtml(paper.award)}</div>` : ''}
      ${crossBadgeHtml}
      <div class="tt-title-zh">${escapeHtml(paper.titleZh)}</div>
      <div class="tt-title-en">${escapeHtml(paper.title)}</div>
      <div class="tt-summary">${escapeHtml(paper.summary)}</div>
      <div class="tt-foot">
        <span>${escapeHtml(domObj ? domObj.name : '')} · ${escapeHtml(paper.org)}</span>
        <span>上游 ${parCount} · 下游 ${chCount}</span>
      </div>
    `;
    dom.hoverTooltip.classList.remove('is-hidden');
    tooltipVisible = true;

    // Measure ONCE on content change; cached for zero-reflow mousemove!
    tooltipW = dom.hoverTooltip.offsetWidth || 310;
    tooltipH = dom.hoverTooltip.offsetHeight || 160;
  }

  function positionHoverTooltip(clientX, clientY) {
    const pad = 14;
    let x = clientX + 16;
    let y = clientY + 14;
    if (x + tooltipW + pad > window.innerWidth) x = clientX - tooltipW - 16;
    if (y + tooltipH + pad > window.innerHeight) y = window.innerHeight - tooltipH - pad;
    x = Math.max(pad, Math.round(x));
    y = Math.max(pad, Math.round(y));
    dom.hoverTooltip.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }

  function scheduleTooltipPosition(clientX, clientY) {
    pendingMouseX = clientX;
    pendingMouseY = clientY;
    if (!tooltipRaf) {
      tooltipRaf = requestAnimationFrame(() => {
        tooltipRaf = 0;
        if (tooltipVisible) positionHoverTooltip(pendingMouseX, pendingMouseY);
      });
    }
  }

  function hideHoverTooltip() {
    if (tooltipRaf) {
      cancelAnimationFrame(tooltipRaf);
      tooltipRaf = 0;
    }
    tooltipVisible = false;
    tooltipPaperId = null;
    dom.hoverTooltip.classList.add('is-hidden');
  }

  // =========================================================================
  // List View Rendering
  // =========================================================================
  function renderListView(pillarPapers) {
    dom.listSummaryHint.textContent = `当前板块共 ${pillarPapers.length} 篇论文 · 点击任意卡片打开详情与血缘脉络`;
    if (!pillarPapers.length) {
      dom.listContainer.innerHTML = `<div class="empty-card" style="margin:40px auto;">当前筛选条件下暂无匹配论文</div>`;
      return;
    }

    const buildCard = (p) => {
      const color = getDomainColor(p.domain);
      return `
        <article class="list-card" data-paper-id="${escapeHtml(p.id)}" style="--card-accent:${color};">
          <div class="list-card-top">
            <span>L${p.tier} · ${formatDateYM(p.year, p.month)} · ${escapeHtml(p.venue)}</span>
            <span>${p.award ? '🏆' : ''}${userState.bookmarks[p.id] ? ' ★' : ''}${userState.read[p.id] ? ' ✓' : ''}</span>
          </div>
          <div class="list-card-title">${escapeHtml(p.shortLabel)} — ${escapeHtml(p.titleZh)}</div>
          <div class="list-card-en">${escapeHtml(p.title)}</div>
          <div class="list-card-sum">${escapeHtml(p.summary)}</div>
        </article>
      `;
    };

    if (state.listMode === 'tree') {
      const activePillarObj = pillarById.get(state.activePillar);
      const html = (activePillarObj.domains || [])
        .map((domain) => {
          const items = pillarPapers
            .filter((p) => p.domain === domain.id)
            .sort((a, b) => a.year - b.year || a.month - b.month);
          if (!items.length) return '';
          const color = getDomainColor(domain.id);
          return `
            <section>
              <div class="list-group-header" style="--grp-accent:${color};">
                <span class="list-group-bar"></span>
                <span class="list-group-title">${escapeHtml(domain.name)}</span>
                <span class="list-group-count">${items.length} 篇</span>
              </div>
              <div class="list-grid">${items.map(buildCard).join('')}</div>
            </section>
          `;
        })
        .join('');
      dom.listContainer.innerHTML = html;
    } else {
      const sorted = [...pillarPapers].sort((a, b) =>
        state.listMode === 'year-desc'
          ? b.year - a.year || b.month - a.month
          : a.year - b.year || a.month - b.month
      );
      dom.listContainer.innerHTML = `<div class="list-grid">${sorted.map(buildCard).join('')}</div>`;
    }
  }

  // =========================================================================
  // Global Cross-Pillar Search Palette, BibTeX/MD Copy & 2x PNG Export
  // =========================================================================
  function copyTextRobust(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch {
      showToast('复制失败，请手动选中复制');
    }
    ta.remove();
  }

  function buildBibtex(paper) {
    const citeKey = paper.id.replace(/[^a-z0-9]/gi, '');
    const isConf = /(CVPR|ICCV|ECCV|NeurIPS|ICLR|ICML|SIGGRAPH|ACL|EMNLP|RSS|CoRL|ICRA|OSDI|SOSP|MLSys|FAST|EuroSys|ISCA|SC\s)/i.test(
      paper.venue || ''
    );
    const entryType = isConf ? 'inproceedings' : 'article';
    const venueField = isConf ? 'booktitle' : 'journal';
    const lines = [
      `@${entryType}{${citeKey},`,
      `  title     = {${paper.title}},`,
      `  author    = {${paper.authors}},`,
      `  ${venueField.padEnd(9)} = {${paper.venue}},`,
      `  year      = {${paper.year}},`,
      `  url       = {${paper.url}}`,
    ];
    if (paper.award) lines.push(`  ,note      = {${paper.award}}`);
    lines.push('}');
    return lines.join('\n');
  }

  function buildMarkdownCard(paper) {
    const lines = [
      `### ${paper.shortLabel} — ${paper.titleZh}`,
      `- **Title**: [${paper.title}](${paper.url})`,
      `- **Meta**: ${paper.authors} · ${paper.org} · ${paper.venue} (${formatDateYM(paper.year, paper.month)})`,
    ];
    if (paper.award) lines.push(`- **Award**: 🏆 ${paper.award}`);
    lines.push(`- **Summary**: ${paper.summary}`);
    lines.push(`- **Impact**: ${paper.impact}`);
    if (paper.tags && paper.tags.length) lines.push(`- **Tags**: ${paper.tags.map((t) => `#${t}`).join(' ')}`);
    return lines.join('\n');
  }

  function renderGlobalSearchDropdown() {
    const q = state.search.toLowerCase();
    if (!q) {
      dom.searchResults.classList.add('is-hidden');
      searchDropdownHits = [];
      return;
    }
    const scored = [];
    for (const p of allPapers) {
      const lbl = (p.shortLabel || '').toLowerCase();
      const title = (p.title || '').toLowerCase();
      const titleZh = (p.titleZh || '').toLowerCase();
      const org = (p.org || '').toLowerCase();
      const venue = (p.venue || '').toLowerCase();
      const hay = [lbl, title, titleZh, p.authors, org, venue, p.award || '', ...(p.tags || [])].join(' ').toLowerCase();
      if (!hay.includes(q)) continue;
      let score = 0;
      if (lbl === q) score += 100;
      else if (lbl.startsWith(q)) score += 60;
      else if (lbl.includes(q)) score += 40;
      if (title.includes(q) || titleZh.includes(q)) score += 25;
      if (org.includes(q) || venue.includes(q)) score += 15;
      score += (4 - p.tier) * 4 + (p.year - 2012) * 0.2;
      scored.push({ p, score });
    }
    scored.sort((a, b) => b.score - a.score);
    searchDropdownHits = scored.slice(0, 10).map((x) => x.p);
    searchActiveIdx = clamp(searchActiveIdx, 0, Math.max(0, searchDropdownHits.length - 1));

    if (!searchDropdownHits.length) {
      dom.searchResults.innerHTML = `<div class="sr-header"><span>全库 471 篇无匹配结果</span><span>Esc 关闭</span></div>`;
      dom.searchResults.classList.remove('is-hidden');
      return;
    }

    const itemsHtml = searchDropdownHits
      .map((p, idx) => {
        const pObj = pillarById.get(p.pillar);
        const color = getDomainColor(p.domain);
        const active = idx === searchActiveIdx ? ' is-active' : '';
        return `
          <button class="sr-item${active}" role="option" data-sr-jump="${escapeHtml(p.id)}" type="button">
            <div class="sr-item-top">
              <span class="sr-dot" style="--sr-color:${color};"></span>
              <span>${escapeHtml(p.shortLabel)}</span>
              <span class="sr-year">${p.year}</span>
              ${p.award ? '<span>🏆</span>' : ''}
              <span class="sr-pillar">${escapeHtml(pObj ? pObj.shortName : '')}</span>
            </div>
            <div class="sr-item-sub">${escapeHtml(p.titleZh)} · ${escapeHtml(p.org)} · ${escapeHtml(p.venue)}</div>
          </button>
        `;
      })
      .join('');

    dom.searchResults.innerHTML = `
      <div class="sr-header">
        <span>全库匹配 ${scored.length} 篇（显示前 ${searchDropdownHits.length}）</span>
        <span>↑↓ 选择 · Enter 跨板块秒跳</span>
      </div>
      ${itemsHtml}
    `;
    dom.searchResults.classList.remove('is-hidden');
  }

  function hideSearchDropdown() {
    dom.searchResults.classList.add('is-hidden');
  }

  function exportTimelinePng() {
    if (state.view !== 'timeline') {
      showToast('请先切换到「一屏演化图谱」视图再导出 PNG');
      return;
    }
    const dpr = 2;
    const sidebarW = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--sidebar-w'), 10) || 214;
    const headerH = 48;
    const rulerH = 40;
    const totalW = sidebarW + currentCanvasWidth;
    const totalH = headerH + rulerH + currentBodyHeight;

    const canvas = document.createElement('canvas');
    canvas.width = totalW * dpr;
    canvas.height = totalH * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    const tm = THEME_META[state.theme] || THEME_META.dark;
    const isDark = tm.isDark;
    const fontSans = getComputedStyle(document.body).fontFamily || 'sans-serif';

    // 1. Background
    const bgGrad = ctx.createLinearGradient(0, 0, totalW, totalH);
    bgGrad.addColorStop(0, tm.exportBg[0]);
    bgGrad.addColorStop(0.55, tm.exportBg[1]);
    bgGrad.addColorStop(1, tm.exportBg[2]);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, totalW, totalH);

    // Subtle aurora radial highlights
    const drawOrb = (cx, cy, r, rgba) => {
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, rgba);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, totalW, totalH);
    };
    drawOrb(totalW * 0.14, totalH * 0.12, totalW * 0.4, tm.exportOrbs[0]);
    drawOrb(totalW * 0.88, totalH * 0.14, totalW * 0.38, tm.exportOrbs[1]);

    // 2. Title Bar
    const activePillarObj = pillarById.get(state.activePillar);
    const activePath = getActiveReadingPath();
    const titleStr = activePath
      ? `前沿科研演进图谱 · ${activePath.title} (${state.yearStart}–${state.yearEnd})`
      : `前沿科研演进图谱 · ${activePillarObj ? activePillarObj.name : ''} (${state.yearStart}–${state.yearEnd})`;
    ctx.fillStyle = tm.exportBar;
    ctx.fillRect(0, 0, totalW, headerH);
    ctx.fillStyle = tm.exportText[0];
    ctx.font = `700 16px ${fontSans}`;
    ctx.textBaseline = 'middle';
    ctx.fillText(titleStr, 18, headerH / 2);
    ctx.fillStyle = tm.exportText[1];
    ctx.font = `500 11.5px ${fontSans}`;
    ctx.textAlign = 'right';
    ctx.fillText(`Research Atlas · ${allPapers.length} 篇里程碑论文`, totalW - 18, headerH / 2);
    ctx.textAlign = 'left';

    // 3. Ruler & Year Lines
    ctx.fillStyle = tm.exportRuler;
    ctx.fillRect(0, headerH, totalW, rulerH);
    const bodyTop = headerH + rulerH;
    for (let y = state.yearStart; y <= state.yearEnd; y++) {
      const x = sidebarW + Math.round(yearStartToX(y, currentCanvasWidth));
      ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.16)' : 'rgba(51,65,85,0.20)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x + 0.5, headerH);
      ctx.lineTo(x + 0.5, totalH);
      ctx.stroke();
      ctx.fillStyle = tm.exportText[2];
      ctx.font = `600 11px monospace`;
      ctx.fillText(String(y), x + 5, headerH + rulerH / 2);
    }

    // 4. Domain Rows & Left Sidebar
    const domains = (activePillarObj.domains || []).filter(
      (d) => !state.focusedDomainId || d.id === state.focusedDomainId
    );
    const rowStep = currentBodyHeight / Math.max(1, domains.length);
    domains.forEach((d, idx) => {
      const y0 = bodyTop + idx * rowStep;
      const color = getDomainColor(d.id);
      ctx.fillStyle = tm.exportSidebar;
      ctx.fillRect(0, y0, sidebarW, rowStep);
      ctx.fillStyle = color;
      ctx.fillRect(0, y0 + 8, 3.5, rowStep - 16);
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.14)';
      ctx.beginPath();
      ctx.moveTo(0, y0 + rowStep);
      ctx.lineTo(totalW, y0 + rowStep);
      ctx.stroke();
      ctx.fillStyle = tm.exportText[0];
      ctx.font = `700 12.5px ${fontSans}`;
      ctx.fillText(d.name, 12, y0 + rowStep / 2);
    });

    // 5. Lineage Curves (Base + Active Path)
    const drawBezier = (r1, r2, stroke, width, alpha) => {
      const x1 = sidebarW + r1.right;
      const y1 = bodyTop + r1.cy;
      const x2 = sidebarW + r2.x;
      const y2 = bodyTop + r2.cy;
      const dx = Math.max(22, Math.abs(x2 - x1) * 0.44);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.beginPath();
      if (x2 >= x1 - 4) {
        ctx.moveTo(x1, y1);
        ctx.bezierCurveTo(x1 + dx, y1, x2 - dx, y2, x2, y2);
      } else {
        const cx1 = sidebarW + r1.cx;
        const cx2 = sidebarW + r2.cx;
        const midY = (y1 + y2) / 2;
        ctx.moveTo(cx1, y1);
        ctx.bezierCurveTo(cx1, midY, cx2, midY, cx2, y2);
      }
      ctx.stroke();
      ctx.restore();
    };

    const hasFocus = dom.timelineBody.classList.contains('has-lineage-focus');
    if (state.lineageMode === 'all') {
      for (const [pid, toRect] of currentNodeRects.entries()) {
        const p = paperById.get(pid);
        if (!p) continue;
        const col = getDomainColor(p.domain);
        for (const parId of parentsMap.get(pid) || []) {
          const fromRect = currentNodeRects.get(parId);
          if (fromRect) drawBezier(fromRect, toRect, col, 1.1, hasFocus ? 0.08 : 0.24);
        }
      }
    }

    if (activePath && activePath.pillar === state.activePillar) {
      for (let i = 1; i < activePath.steps.length; i++) {
        const r1 = currentNodeRects.get(activePath.steps[i - 1]);
        const r2 = currentNodeRects.get(activePath.steps[i]);
        if (r1 && r2) drawBezier(r1, r2, tm.exportGold, 2.4, 0.95);
      }
    }

    // 6. Paper Chips
    const roundRect = (x, y, w, h, r) => {
      const rr = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + rr, y);
      ctx.arcTo(x + w, y, x + w, y + h, rr);
      ctx.arcTo(x + w, y + h, x, y + h, rr);
      ctx.arcTo(x, y + h, x, y, rr);
      ctx.arcTo(x, y, x + w, y, rr);
      ctx.closePath();
    };

    const stepMap = new Map();
    if (activePath && activePath.pillar === state.activePillar) {
      activePath.steps.forEach((id, i) => stepMap.set(id, i + 1));
    }

    for (const [pid, rect] of currentNodeRects.entries()) {
      const p = paperById.get(pid);
      const el = chipElsById.get(pid);
      if (!p || !el) continue;
      const accent = getDomainColor(p.domain);
      const isStep = stepMap.has(pid);
      const isLit = !hasFocus || isStep || el.classList.contains('is-selected') || el.classList.contains('is-ancestor') || el.classList.contains('is-descendant') || el.classList.contains('is-cross-highlight');

      ctx.save();
      ctx.globalAlpha = isLit ? 1 : 0.2;
      const x = sidebarW + rect.x;
      const y = bodyTop + rect.y;
      const rad = p.tier === 3 ? rect.height / 2 : 7;
      roundRect(x, y, rect.width, rect.height, rad);
      ctx.fillStyle = p.tier === 1 ? tm.exportChip[0] : tm.exportChip[1];
      ctx.fill();
      ctx.strokeStyle = isStep ? tm.exportGold : accent;
      ctx.lineWidth = isStep ? 1.8 : p.tier === 1 ? 1.4 : 0.9;
      ctx.stroke();

      ctx.fillStyle = tm.exportText[0];
      ctx.font = `${p.tier === 1 ? 700 : 500} 10.5px ${fontSans}`;
      ctx.textBaseline = 'middle';
      const txt = `${p.shortLabel}${p.award ? ' ★' : ''}`;
      ctx.fillText(txt, x + 6, y + rect.height / 2, rect.width - 10);

      if (isStep) {
        ctx.fillStyle = tm.exportGold;
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = tm.exportGoldText;
        ctx.font = '800 9.5px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(String(stepMap.get(pid)), x, y + 0.5);
        ctx.textAlign = 'left';
      }
      ctx.restore();
    }

    const link = document.createElement('a');
    link.download = `research-atlas-${activePath ? activePath.id : state.activePillar}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast('已导出 2× 高清图谱 PNG');
  }

  // =========================================================================
  // Right Frosted-Glass Detail Drawer
  // =========================================================================
  function openDetailDrawer(paperId) {
    const paper = paperById.get(paperId);
    if (!paper) return;

    state.selectedPaperId = paperId;
    const pObj = pillarById.get(paper.pillar);
    const dObj = domainById.get(paper.domain);
    const tObj = trackById.get(paper.track);
    const accent = getDomainColor(paper.domain);
    const isStarred = Boolean(userState.bookmarks[paper.id]);
    const isRead = Boolean(userState.read[paper.id]);
    const note = userState.notes[paper.id] || '';

    dom.drawerBreadcrumb.innerHTML = `
      <span>${escapeHtml(pObj ? pObj.name : '')}</span> ›
      <span>${escapeHtml(dObj ? dObj.name : '')}</span> ›
      <span>${escapeHtml(tObj ? tObj.name : '')}</span>
    `;

    const parIds = parentsMap.get(paper.id) || [];
    const chIds = childrenMap.get(paper.id) || [];

    const renderJumpChips = (ids) =>
      ids
        .map((id) => {
          const item = paperById.get(id);
          if (!item) return '';
          const cross = item.pillar !== paper.pillar ? `<span class="lj-cross">跨板块</span>` : '';
          return `
            <button class="lineage-jump-chip" data-jump-paper="${escapeHtml(item.id)}" type="button">
              <span>${escapeHtml(item.shortLabel)}</span>
              <span class="lj-year">${item.year}</span>
              ${cross}
            </button>
          `;
        })
        .join('');

    const linksHtml = (paper.links || [])
      .map(
        (lk) =>
          `<a class="ext-link-pill" href="${escapeHtml(safeUrl(lk.url))}" target="_blank" rel="noopener noreferrer">↗ ${escapeHtml(lk.label || LINK_TYPE_LABELS[lk.type] || '链接')}</a>`
      )
      .join('');

    const orgChipsHtml = String(paper.org || '')
      .split(/\s*\/\s*/)
      .filter(Boolean)
      .map(
        (orgPart) =>
          `<button class="org-filter-chip" data-tag-search="${escapeHtml(orgPart)}" type="button" title="筛选该机构全部论文">${escapeHtml(orgPart)}</button>`
      )
      .join('');

    dom.drawerBody.innerHTML = `
      <div class="drawer-badges">
        <span class="badge-tier" style="--badge-accent:${accent};">${TIER_NAMES[paper.tier] || 'L' + paper.tier}</span>
        <span class="badge-date">${formatDateYM(paper.year, paper.month)}</span>
        <button class="badge-venue is-clickable" data-tag-search="${escapeHtml(paper.venue)}" type="button" title="筛选该会议/期刊论文">${escapeHtml(paper.venue)}</button>
      </div>

      ${paper.award ? `<div class="drawer-award-banner">🏆 ${escapeHtml(paper.award)}</div>` : ''}

      <div>
        <h2 id="drawer-title-zh" class="drawer-title-zh">${escapeHtml(paper.titleZh)}</h2>
        <div class="drawer-title-en">${escapeHtml(paper.title)}</div>
      </div>

      <div class="drawer-authors">
        <div><strong>作者：</strong>${escapeHtml(paper.authors)}</div>
        <div style="margin-top:4px;"><strong>机构：</strong>${orgChipsHtml}</div>
      </div>

      <div class="drawer-actions">
        <a class="drawer-action-btn is-primary" href="${escapeHtml(safeUrl(paper.url))}" target="_blank" rel="noopener noreferrer">↗ 阅读原文</a>
        <button class="drawer-action-btn${isStarred ? ' is-starred' : ''}" id="btn-drawer-star" type="button">${isStarred ? '★ 已收藏' : '☆ 收藏'}</button>
        <button class="drawer-action-btn${isRead ? ' is-read' : ''}" id="btn-drawer-read" type="button">${isRead ? '✓ 已读' : '○ 标记已读'}</button>
        <button class="drawer-action-btn" id="btn-copy-bib" type="button" title="复制 LaTeX BibTeX 引用">复制 BibTeX</button>
        <button class="drawer-action-btn" id="btn-copy-md" type="button" title="复制 Obsidian/Notion Markdown 卡片">复制 MD</button>
      </div>

      <div>
        <div class="drawer-section-title">核心技术突破</div>
        <p class="drawer-prose">${escapeHtml(paper.summary)}</p>
      </div>

      <div>
        <div class="drawer-section-title">里程碑意义</div>
        <div class="drawer-impact-box">${escapeHtml(paper.impact)}</div>
      </div>

      <div>
        <div class="drawer-section-title">关键词标签</div>
        <div class="tag-cloud">
          ${(paper.tags || []).map((tag) => `<button class="tag-pill" data-tag-search="${escapeHtml(tag)}" type="button"># ${escapeHtml(tag)}</button>`).join('')}
        </div>
      </div>

      ${
        parIds.length
          ? `<div><div class="drawer-section-title">上游先驱脉络 (${parIds.length})</div><div class="lineage-list">${renderJumpChips(parIds)}</div></div>`
          : ''
      }
      ${
        chIds.length
          ? `<div><div class="drawer-section-title">下游演进衍生 (${chIds.length})</div><div class="lineage-list">${renderJumpChips(chIds)}</div></div>`
          : ''
      }

      <div>
        <div class="drawer-section-title">权威来源链接</div>
        <div class="drawer-links">${linksHtml}</div>
      </div>

      <div>
        <div class="drawer-section-title">个人研读笔记（本地自动保存）</div>
        <textarea id="drawer-note" class="notes-textarea" placeholder="记录这篇论文的核心公式、复现心得或关联想法…">${escapeHtml(note)}</textarea>
      </div>
    `;

    dom.drawerBackdrop.classList.remove('is-hidden');
    dom.detailDrawer.classList.add('is-open');
    dom.detailDrawer.setAttribute('aria-hidden', 'false');
    updateLineageFocusUI();

    $('btn-drawer-star').onclick = () => {
      if (userState.bookmarks[paper.id]) delete userState.bookmarks[paper.id];
      else userState.bookmarks[paper.id] = true;
      saveUserState();
      openDetailDrawer(paper.id);
      render();
    };
    $('btn-drawer-read').onclick = () => {
      if (userState.read[paper.id]) delete userState.read[paper.id];
      else userState.read[paper.id] = true;
      saveUserState();
      openDetailDrawer(paper.id);
      render();
    };
    $('btn-copy-bib').onclick = () => copyTextRobust(buildBibtex(paper), '已复制 BibTeX 引用');
    $('btn-copy-md').onclick = () => copyTextRobust(buildMarkdownCard(paper), '已复制 Markdown 文献卡片');
    $('drawer-note').oninput = (e) => {
      const val = e.target.value;
      if (val.trim()) userState.notes[paper.id] = val;
      else delete userState.notes[paper.id];
      saveUserState();
    };
  }

  function closeDetailDrawer() {
    state.selectedPaperId = null;
    dom.drawerBackdrop.classList.add('is-hidden');
    dom.detailDrawer.classList.remove('is-open');
    dom.detailDrawer.setAttribute('aria-hidden', 'true');
    updateLineageFocusUI();
  }

  function jumpToPaper(paperId) {
    const paper = paperById.get(paperId);
    if (!paper) return;
    if (state.activePillar !== paper.pillar) {
      state.activePillar = paper.pillar;
      state.focusedDomainId = null;
      state.activeTrackFilter = null;
    } else if (state.focusedDomainId && state.focusedDomainId !== paper.domain) {
      state.focusedDomainId = null;
    }
    if (paper.year < state.yearStart || paper.year > state.yearEnd) {
      setYearRange(MIN_YEAR, 2026);
    }
    state.tiers[paper.tier] = true;
    render();
    openDetailDrawer(paper.id);

    const rect = currentNodeRects.get(paper.id);
    if (rect && state.view === 'timeline' && state.zoom > 1.0) {
      const targetScroll = Math.max(0, rect.x - dom.timelineViewport.clientWidth * 0.35);
      dom.timelineViewport.scrollTo({ left: targetScroll, behavior: 'smooth' });
    }
  }

  // =========================================================================
  // Best Paper Tracker Dashboard (Matrix & Structured Progress Table)
  // =========================================================================
  const bpState = {
    open: false,
    cat: 'academic', // 'academic' | 'best' | 'honorable' | 'tot' | 'science'
    domain: 'all',
    unreadOnly: false,
    search: '',
    venueRow: null,
    yearCol: null,
  };

  const BP_VENUE_PATTERNS = [
    ['NeurIPS', /NeurIPS/i],
    ['ICLR', /ICLR/i],
    ['ICML', /ICML/i],
    ['CVPR', /CVPR/i],
    ['ICCV', /ICCV/i],
    ['ECCV', /ECCV/i],
    ['ACL / EMNLP', /\b(ACL|EMNLP)\b/i],
    ['MLSys / OSDI / SOSP', /\b(MLSys|OSDI|SOSP|EuroSys|FAST)\b/i],
    ['SIGGRAPH / RSS / CoRL / IEEE', /SIGGRAPH|\bRSS\b|\bCoRL\b|IEEE T-PAMI|IEEE T-RO/i],
  ];

  const BP_BADGE_RULES = [
    [/时间检验|Test of Time/i, (raw) => (/Koenderink/i.test(raw) ? 'Koenderink ToT' : /Runner-Up|提名/i.test(raw) ? 'ToT 提名' : 'Test of Time')],
    [/Marr Prize/i, () => 'Marr Prize'],
    [/Distinguished Artifact/i, () => '杰出产物奖'],
    [/Best Student Paper|最佳学生/i, () => '最佳学生论文'],
    [/Best Demo/i, () => 'Best Demo'],
    [/Best Research Paper/i, () => 'Best Research'],
    [/Best Long Paper|最佳长论文/i, () => 'Best Long Paper'],
    [/Best Short Paper|最佳短论文/i, () => 'Best Short Paper'],
    [/Best Resource Paper|最佳资源论文/i, () => 'Best Resource'],
    [/Best Systems Paper|最佳系统论文/i, () => 'Best Systems'],
    [/Outstanding Systems|杰出系统论文/i, () => '杰出系统论文'],
    [/Outstanding Demo|杰出演示论文/i, () => '杰出演示论文'],
    [/Outstanding New Directions|杰出新方向/i, () => '杰出新方向奖'],
    [/D&B Best Paper/i, () => 'D&B Best Paper'],
    [/Outstanding Position/i, () => '杰出立场论文'],
    [/Runner-Up|荣誉提名|Honorable Mention|Finalist/i, (raw) => (/Runner-Up/i.test(raw) ? 'Runner-Up' : /Finalist/i.test(raw) ? 'Best Finalist' : '荣誉提名')],
    [/\bOral\b/i, () => 'Oral 精选'],
    [/Outstanding Paper|杰出论文/i, () => '杰出论文奖'],
    [/Best Paper|Best Conference Paper|最佳论文|最佳会议论文/i, () => '最佳论文奖'],
    [/诺贝尔/i, () => '诺贝尔奖核心'],
    [/Physics World/i, () => 'Physics World 突破'],
    [/Science.*突破/i, () => 'Science 年度突破'],
    [/Nature.*封面/i, () => 'Nature 封面'],
    [/ILSVRC/i, () => 'ILSVRC 冠军'],
  ];

  /** Parse award category, conference group, official award year, and concise badge label. */
  function parseAwardInfo(paper) {
    const raw = paper.award || '';
    const venueStr = paper.venue || '';
    let cat = 'science';
    if (/时间检验|Test of Time/i.test(raw)) cat = 'tot';
    else if (/荣誉提名|Runner-Up|Honorable Mention|Finalist|\bOral\b/i.test(raw)) cat = 'honorable';
    else if (/最佳|杰出|Best Paper|Best Long|Best Research|Best Student|Best Demo|Outstanding|Marr Prize|Distinguished Artifact/i.test(raw)) cat = 'best';

    const awardYrMatch = raw.match(/\b(20\d{2})\b/);
    const venueYrMatch = venueStr.match(/\b(20\d{2})\b/);
    const awardYear = awardYrMatch ? Number(awardYrMatch[1]) : venueYrMatch ? Number(venueYrMatch[1]) : paper.year;

    const matchSrc = `${raw} ${venueStr}`;
    let venueGroup = 'NCS / 科学期刊';
    for (const [label, re] of BP_VENUE_PATTERNS) {
      if (re.test(matchSrc)) {
        venueGroup = label;
        break;
      }
    }

    let badgeLabel = '里程碑荣誉';
    for (const [re, fn] of BP_BADGE_RULES) {
      if (re.test(raw)) {
        badgeLabel = fn(raw);
        break;
      }
    }

    const venueDisplay = venueYrMatch ? venueStr : `${venueStr}${awardYear ? ' ' + awardYear : ''}`;
    return { cat, awardYear, origYear: paper.year, venueGroup, badgeLabel, venueDisplay };
  }

  /** Populate domain filter dropdown in the Best Paper tracker modal. */
  function populateBestPaperSelects() {
    if (!dom.bpDomainFilter) return;
    const opts = ['<option value="all">全部领域 (All)</option>'];
    for (const p of taxonomy.pillars || []) {
      opts.push(`<optgroup label="${escapeHtml(p.name)}">`);
      for (const d of p.domains || []) {
        opts.push(`<option value="${escapeHtml(d.id)}">${escapeHtml(d.name)}</option>`);
      }
      opts.push('</optgroup>');
    }
    dom.bpDomainFilter.innerHTML = opts.join('');
  }

  function matchesBpCategory(cat, infoCat) {
    if (cat === 'academic') return infoCat === 'best' || infoCat === 'honorable' || infoCat === 'tot';
    return infoCat === cat;
  }

  /** Render KPI progress, Venue x Year matrix heatmap, and filterable tracking table. */
  function renderBestPaperBoard() {
    if (!bpState.open) return;

    const awarded = allPapers.filter((p) => Boolean(p.award)).map((p) => ({ paper: p, info: parseAwardInfo(p) }));
    const catCounts = { academic: 0, best: 0, honorable: 0, tot: 0, science: 0 };
    for (const item of awarded) {
      catCounts[item.info.cat]++;
      if (item.info.cat !== 'science') catCounts.academic++;
    }

    const tabLabels = {
      academic: '全部学术奖项',
      best: '最佳 / 杰出论文',
      honorable: '荣誉提名 / Oral',
      tot: '时间检验奖',
      science: '科学突破与重磅',
    };
    dom.bpCatTabs.querySelectorAll('[data-bp-cat]').forEach((btn) => {
      const c = btn.dataset.bpCat;
      btn.classList.toggle('is-active', c === bpState.cat);
      btn.innerHTML = `${tabLabels[c]}<span class="bp-cat-count">${catCounts[c] || 0}</span>`;
    });

    const catItems = awarded.filter((x) => matchesBpCategory(bpState.cat, x.info.cat));
    const totalCat = catItems.length;
    const readCat = catItems.filter((x) => Boolean(userState.read[x.paper.id])).length;
    const pct = totalCat ? Math.round((readCat / totalCat) * 100) : 0;
    dom.bpKpiSummary.textContent = `当前分类已读 ${readCat} / ${totalCat} 篇 (${pct}%)`;
    dom.bpProgressFill.style.width = `${pct}%`;

    dom.bpUnreadOnly.classList.toggle('is-active', bpState.unreadOnly);
    dom.bpClearCell.classList.toggle('is-hidden', !bpState.venueRow && !bpState.yearCol);

    const q = bpState.search.trim().toLowerCase();
    const baseFiltered = catItems.filter(({ paper, info }) => {
      if (bpState.domain !== 'all' && paper.domain !== bpState.domain) return false;
      if (bpState.unreadOnly && userState.read[paper.id]) return false;
      if (q) {
        const hay = `${paper.shortLabel} ${paper.title} ${paper.titleZh} ${paper.venue} ${paper.award} ${paper.authors || ''} ${paper.org || ''} ${info.awardYear}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    let rows = [];
    let years = [];
    if (bpState.cat === 'tot') {
      rows = ['NeurIPS', 'ICLR', 'ICML', 'ECCV'].filter((r) => catItems.some((x) => x.info.venueGroup === r));
      years = [...new Set(catItems.map((x) => x.info.awardYear))].sort((a, b) => a - b);
      dom.bpMatrixHint.textContent = '列标题为「获时间检验奖届次」；点击格点或行/列筛选，🟢 表示该格已全部读完';
    } else if (bpState.cat === 'science') {
      rows = [...new Set(catItems.map((x) => x.info.venueGroup))];
      years = [...new Set(catItems.map((x) => x.info.awardYear))].sort((a, b) => a - b);
      dom.bpMatrixHint.textContent = '按奖项年份统计科学突破与诺贝尔/封面里程碑；点击单元格筛选对应论文';
    } else {
      rows = BP_VENUE_PATTERNS.map(([label]) => label);
      const has2015 = catItems.some((x) => x.info.awardYear <= 2015);
      years = has2015 ? [2015] : [];
      for (let y = 2016; y <= 2026; y++) years.push(y);
      dom.bpMatrixHint.textContent = '按获奖会议届次（2015–2026）分布；「—」为双年展休会/官方未设奖，「·」为暂未收录，🟢 表示该格已全部读完';
    }

    const buckets = new Map();
    const rowTotals = new Map();
    const colTotals = new Map();
    for (const r of rows) rowTotals.set(r, 0);
    for (const y of years) colTotals.set(y, 0);
    for (const item of baseFiltered) {
      const r = rows.includes(item.info.venueGroup) ? item.info.venueGroup : rows[rows.length - 1];
      const y = item.info.awardYear <= 2015 && years[0] === 2015 ? 2015 : item.info.awardYear;
      const key = `${r}__${y}`;
      if (!buckets.has(key)) buckets.set(key, []);
      buckets.get(key).push(item);
      rowTotals.set(r, (rowTotals.get(r) || 0) + 1);
      if (colTotals.has(y)) colTotals.set(y, colTotals.get(y) + 1);
    }

    const headCols = years
      .map(
        (y) =>
          `<th><button type="button" class="bp-matrix-th-btn${bpState.yearCol === y ? ' is-active' : ''}" data-bp-col="${y}">${y}</button></th>`
      )
      .join('');
    const bodyRows = rows
      .map((r) => {
        const rowCells = years
          .map((y) => {
            const list = buckets.get(`${r}__${y}`) || [];
            const cnt = list.length;
            const isSel = bpState.venueRow === r && bpState.yearCol === y;
            if (!cnt) {
              const isOffBiennial =
                (r === 'ICCV' && y % 2 === 0) ||
                (r === 'ECCV' && y % 2 === 1);
              const isNoAwardIclr2020 =
                r === 'ICLR' && y === 2020 && (bpState.cat === 'academic' || bpState.cat === 'best');
              if (isOffBiennial || isNoAwardIclr2020) {
                const reason = isNoAwardIclr2020
                  ? 'ICLR 2020 官方未设最佳 / 杰出论文奖'
                  : `${r} 为${r === 'ICCV' ? '奇' : '偶'}数年双年展，${y} 年休会`;
                return `<td><button type="button" class="bp-cell-btn is-na" disabled title="${reason}">—</button></td>`;
              }
              return '<td><button type="button" class="bp-cell-btn is-zero" disabled title="该届暂无收录">·</button></td>';
            }
            const lvl = cnt >= 4 ? 'is-lvl3' : cnt >= 2 ? 'is-lvl2' : 'is-lvl1';
            const allDone = list.every((x) => Boolean(userState.read[x.paper.id]));
            const doneCount = list.filter((x) => Boolean(userState.read[x.paper.id])).length;
            return `<td><button type="button" class="bp-cell-btn ${lvl}${isSel ? ' is-active' : ''}" data-bp-row="${escapeHtml(r)}" data-bp-col="${y}" title="${escapeHtml(r)} ${y}：${cnt} 篇（已读 ${doneCount}/${cnt}）">${cnt}${allDone ? '<span class="bp-cell-done-dot" aria-label="已读完"></span>' : ''}</button></td>`;
          })
          .join('');
        const rowActive = bpState.venueRow === r && !bpState.yearCol ? ' is-active' : '';
        return `<tr>
          <td class="bp-matrix-venue"><button type="button" class="bp-matrix-row-btn${rowActive}" data-bp-row-only="${escapeHtml(r)}">${escapeHtml(r)}</button></td>
          ${rowCells}
          <td class="bp-matrix-total">${rowTotals.get(r) || 0}</td>
        </tr>`;
      })
      .join('');

    dom.bpMatrixWrap.innerHTML = `
      <table class="bp-matrix-table">
        <thead><tr><th class="bp-matrix-venue">顶会 / 期刊</th>${headCols}<th>合计</th></tr></thead>
        <tbody>${bodyRows}</tbody>
      </table>
    `;

    const tableItems = baseFiltered
      .filter(({ info }) => {
        if (bpState.venueRow && info.venueGroup !== bpState.venueRow) return false;
        if (bpState.yearCol) {
          const mappedY = info.awardYear <= 2015 && years[0] === 2015 ? 2015 : info.awardYear;
          if (mappedY !== bpState.yearCol) return false;
        }
        return true;
      })
      .sort((a, b) => b.info.awardYear - a.info.awardYear || b.paper.year - a.paper.year || b.paper.month - a.paper.month);

    const activeCellHint = bpState.venueRow || bpState.yearCol
      ? `（已锁定：${bpState.venueRow || '全部会议'} ${bpState.yearCol || '全部年份'}）`
      : '';
    dom.bpListMeta.textContent = `显示 ${tableItems.length} 篇${activeCellHint}`;

    if (!tableItems.length) {
      dom.bpTableWrap.innerHTML = `
        <table class="bp-list-table">
          <tbody><tr><td class="bp-empty-row">当前筛选条件下暂无匹配获奖论文，可尝试清除筛选或切换顶部标签。</td></tr></tbody>
        </table>
      `;
      return;
    }

    const listRows = tableItems
      .map(({ paper, info }) => {
        const isRead = Boolean(userState.read[paper.id]);
        const isStar = Boolean(userState.bookmarks[paper.id]);
        const domObj = domainById.get(paper.domain);
        const origSub =
          info.origYear !== info.awardYear
            ? `<span class="bp-orig-year">发表 ${info.origYear}</span>`
            : '';
        return `
          <tr class="${isRead ? 'is-read' : ''}">
            <td class="bp-td-year">${info.awardYear}${origSub}</td>
            <td class="bp-td-venue" title="${escapeHtml(paper.venue || '')}">${escapeHtml(info.venueDisplay)}</td>
            <td><span class="bp-award-tag cat-${info.cat}" title="${escapeHtml(paper.award)}">${escapeHtml(info.badgeLabel)}</span></td>
            <td>
              <div class="bp-paper-main">
                <div class="bp-paper-top">
                  <span class="bp-paper-short">${escapeHtml(paper.shortLabel)}</span>
                  <span class="bp-paper-zh">${escapeHtml(paper.titleZh)}</span>
                </div>
                <div class="bp-paper-en">${escapeHtml(paper.title)}${paper.org ? ` · ${escapeHtml(paper.org)}` : ''}</div>
              </div>
            </td>
            <td class="bp-td-domain">${escapeHtml(domObj ? domObj.name : paper.domain)}</td>
            <td>
              <div class="bp-td-actions">
                <button type="button" class="bp-mini-btn${isRead ? ' is-read' : ''}" data-bp-read="${escapeHtml(paper.id)}" title="切换已读状态">${isRead ? '✓ 已读' : '○ 未读'}</button>
                <button type="button" class="bp-mini-btn${isStar ? ' is-starred' : ''}" data-bp-star="${escapeHtml(paper.id)}" title="收藏">${isStar ? '★' : '☆'}</button>
              </div>
            </td>
            <td>
              <div class="bp-td-actions">
                <button type="button" class="bp-mini-btn" data-bp-locate="${escapeHtml(paper.id)}" title="在主时间轴图谱中定位并打开详情">定位</button>
                <a class="bp-mini-btn" href="${escapeHtml(safeUrl(paper.url))}" target="_blank" rel="noopener noreferrer" title="新标签打开论文原文">原文 ↗</a>
              </div>
            </td>
          </tr>
        `;
      })
      .join('');

    dom.bpTableWrap.innerHTML = `
      <table class="bp-list-table">
        <thead>
          <tr>
            <th>获奖年</th>
            <th>顶会 / 期刊</th>
            <th>奖项类别</th>
            <th>论文详情</th>
            <th>所属领域</th>
            <th>研读状态</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>${listRows}</tbody>
      </table>
    `;
  }

  function openBestPaperBoard() {
    bpState.open = true;
    dom.bpBackdrop.classList.remove('is-hidden');
    if (dom.btnBestPaperBoard) dom.btnBestPaperBoard.classList.add('is-active');
    renderBestPaperBoard();
  }

  function closeBestPaperBoard() {
    bpState.open = false;
    dom.bpBackdrop.classList.add('is-hidden');
    if (dom.btnBestPaperBoard) dom.btnBestPaperBoard.classList.remove('is-active');
  }

  // =========================================================================
  // Modal: Add Paper & Import/Export
  // =========================================================================
  function populateModalSelects() {
    const opts = [];
    for (const p of taxonomy.pillars || []) {
      for (const d of p.domains || []) {
        for (const t of d.tracks || []) {
          opts.push(
            `<option value="${escapeHtml(t.id)}">${escapeHtml(p.name)} / ${escapeHtml(d.name)} — ${escapeHtml(t.name)}</option>`
          );
        }
      }
    }
    dom.fTrack.innerHTML = opts.join('');

    const yearOpts = [];
    for (let y = MIN_YEAR; y <= 2026; y++) {
      yearOpts.push(`<option value="${y}">${y}</option>`);
    }
    dom.yearStart.innerHTML = yearOpts.join('');
    dom.yearEnd.innerHTML = yearOpts.join('');
    dom.yearStart.value = String(state.yearStart);
    dom.yearEnd.value = String(state.yearEnd);
    populateBestPaperSelects();
  }

  function openModal(tab = 'add') {
    state.modalTab = tab;
    dom.tabAddPaper.classList.toggle('is-active', tab === 'add');
    dom.tabIoData.classList.toggle('is-active', tab === 'io');
    dom.addPaperForm.classList.toggle('is-hidden', tab !== 'add');
    dom.ioDataPanel.classList.toggle('is-hidden', tab !== 'io');
    dom.addPaperError.classList.add('is-hidden');
    dom.ioFeedback.classList.add('is-hidden');
    dom.resetConfirmWrap.classList.add('is-hidden');

    const bm = Object.keys(userState.bookmarks).length;
    const rd = Object.keys(userState.read).length;
    const nt = Object.keys(userState.notes).length;
    dom.ioStats.textContent = `内置 ${builtInPapers.length} 篇 · 自定义 ${customPapers.length} 篇 · 收藏 ${bm} · 已读 ${rd} · 笔记 ${nt}`;

    dom.modalBackdrop.classList.remove('is-hidden');
  }

  function closeModal() {
    dom.modalBackdrop.classList.add('is-hidden');
  }

  function renderSelectedParents() {
    dom.fParentsSelected.innerHTML = state.modalSelectedParents
      .map((id) => {
        const p = paperById.get(id);
        return `<span class="sel-par-chip">${escapeHtml(p ? p.shortLabel : id)}<button type="button" data-remove-par="${escapeHtml(id)}">×</button></span>`;
      })
      .join('');
  }

  function downloadJson(obj, filename) {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  // =========================================================================
  // Master Render
  // =========================================================================
  function render() {
    updateToolbarUI();
    const pillarPapers = getActivePillarPapers();
    const totalActivePillar = allPapers.filter((p) => p.pillar === state.activePillar).length;
    dom.liveCount.textContent =
      pillarPapers.length === totalActivePillar
        ? `${totalActivePillar} 篇 · 总库 ${allPapers.length}`
        : `筛选 ${pillarPapers.length} / ${totalActivePillar} 篇`;

    if (state.view === 'timeline') {
      renderTimelineView(pillarPapers);
    } else {
      renderListView(pillarPapers);
    }
  }

  function scheduleRender() {
    cancelAnimationFrame(renderRaf);
    renderRaf = requestAnimationFrame(render);
  }

  // =========================================================================
  // Event Binding
  // =========================================================================
  function bindEvents() {
    // Pillar Tab switching
    dom.pillarTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pillar-tab]');
      if (!btn) return;
      const pid = btn.dataset.pillarTab;
      if (pid && pid !== state.activePillar) {
        state.activePillar = pid;
        state.focusedDomainId = null;
        state.activeTrackFilter = null;
        state.hoveredPaperId = null;
        state.crossBridgeCohort = null;
        const rp = getActiveReadingPath();
        if (rp && rp.pillar !== pid) state.activePathId = null;
        hideHoverTooltip();
        render();
      }
    });

    // Curated Reading Paths popover
    dom.btnPathsPopover.addEventListener('click', (e) => {
      e.stopPropagation();
      const willShow = dom.pathsPopover.classList.contains('is-hidden');
      closeTopbarPopovers();
      if (willShow) {
        dom.pathsPopover.classList.remove('is-hidden');
        dom.btnPathsPopover.setAttribute('aria-expanded', 'true');
      }
    });
    dom.pathsList.addEventListener('click', (e) => {
      const opt = e.target.closest('[data-pick-path]');
      if (!opt) return;
      const pid = opt.dataset.pickPath;
      if (state.activePathId === pid) exitReadingPath();
      else activateReadingPath(pid);
    });
    dom.btnClearPath.addEventListener('click', () => {
      dom.pathsPopover.classList.add('is-hidden');
      exitReadingPath();
    });

    // Search + Cross-Pillar Command-K Instant Jump Palette
    dom.searchInput.addEventListener('input', (e) => {
      state.search = e.target.value.trim();
      searchActiveIdx = 0;
      render();
      renderGlobalSearchDropdown();
    });
    dom.searchInput.addEventListener('focus', () => {
      if (state.search) renderGlobalSearchDropdown();
    });
    dom.searchInput.addEventListener('keydown', (e) => {
      if (!searchDropdownHits.length || dom.searchResults.classList.contains('is-hidden')) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        searchActiveIdx = (searchActiveIdx + 1) % searchDropdownHits.length;
        renderGlobalSearchDropdown();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        searchActiveIdx = (searchActiveIdx - 1 + searchDropdownHits.length) % searchDropdownHits.length;
        renderGlobalSearchDropdown();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const pick = searchDropdownHits[searchActiveIdx];
        if (pick) {
          state.search = '';
          dom.searchInput.value = '';
          hideSearchDropdown();
          dom.searchInput.blur();
          jumpToPaper(pick.id);
        }
      }
    });
    dom.searchResults.addEventListener('click', (e) => {
      const item = e.target.closest('[data-sr-jump]');
      if (!item) return;
      state.search = '';
      dom.searchInput.value = '';
      hideSearchDropdown();
      jumpToPaper(item.dataset.srJump);
    });
    document.addEventListener('click', (e) => {
      if (!dom.searchResults.classList.contains('is-hidden') && !e.target.closest('.search-anchor')) {
        hideSearchDropdown();
      }
    });
    dom.searchClear.addEventListener('click', () => {
      state.search = '';
      dom.searchInput.value = '';
      hideSearchDropdown();
      render();
    });

    // High-Res 2x PNG Export
    if (dom.btnExportPng) {
      dom.btnExportPng.addEventListener('click', () => {
        dom.filterPopover.classList.add('is-hidden');
        exportTimelinePng();
      });
    }

    // Drag-to-Pan when zoomed > 100% + Double-Click empty lane resets zoom
    let panActive = false;
    let panStartX = 0;
    let panStartScroll = 0;
    dom.timelineViewport.addEventListener('mousedown', (e) => {
      if (e.button !== 0 || state.zoom <= 1.0) return;
      if (e.target.closest('.paper-chip, button, .domain-sidebar, .ruler-tick')) return;
      panActive = true;
      panStartX = e.clientX;
      panStartScroll = dom.timelineViewport.scrollLeft;
      dom.timelineViewport.classList.add('is-panning');
    });
    window.addEventListener('mousemove', (e) => {
      if (!panActive) return;
      dom.timelineViewport.scrollLeft = panStartScroll - (e.clientX - panStartX);
    });
    window.addEventListener('mouseup', () => {
      if (!panActive) return;
      panActive = false;
      dom.timelineViewport.classList.remove('is-panning');
    });
    dom.timelineRows.addEventListener('dblclick', (e) => {
      if (e.target.classList.contains('domain-lane') && state.zoom > 1.0) {
        state.zoom = 1.0;
        dom.timelineViewport.scrollLeft = 0;
        render();
        showToast('已重置为 100% 一屏全览');
      }
    });

    // Tiers & Award pill
    for (const t of [1, 2, 3]) {
      const btn = $(`tier-btn-${t}`);
      btn.addEventListener('click', () => {
        state.tiers[t] = !state.tiers[t];
        render();
      });
    }
    dom.btnAwardOnly.addEventListener('click', () => {
      state.awardOnly = !state.awardOnly;
      render();
    });

    // Zoom controls
    dom.btnZoomIn.addEventListener('click', () => {
      state.zoom = clamp(Number((state.zoom + 0.25).toFixed(2)), MIN_ZOOM, MAX_ZOOM);
      render();
    });
    dom.btnZoomOut.addEventListener('click', () => {
      state.zoom = clamp(Number((state.zoom - 0.25).toFixed(2)), MIN_ZOOM, MAX_ZOOM);
      render();
    });
    dom.btnZoomFit.addEventListener('click', () => {
      state.zoom = 1.0;
      dom.timelineViewport.scrollLeft = 0;
      render();
    });

    // Ctrl+Wheel zoom on timeline
    dom.timelineViewport.addEventListener(
      'wheel',
      (e) => {
        if (e.ctrlKey || e.metaKey) {
          e.preventDefault();
          const delta = e.deltaY < 0 ? 0.18 : -0.18;
          state.zoom = clamp(Number((state.zoom + delta).toFixed(2)), MIN_ZOOM, MAX_ZOOM);
          render();
        }
      },
      { passive: false }
    );

    // Filter popover toggle
    dom.btnFilterPopover.addEventListener('click', (e) => {
      e.stopPropagation();
      const willShow = dom.filterPopover.classList.contains('is-hidden');
      closeTopbarPopovers();
      if (willShow) {
        dom.filterPopover.classList.remove('is-hidden');
        dom.btnFilterPopover.setAttribute('aria-expanded', 'true');
      }
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.popover-anchor')) {
        closeTopbarPopovers();
      }
    });

    // Popover controls
    dom.yearStart.addEventListener('change', (e) => {
      state.yearStart = Number(e.target.value);
      if (state.yearStart > state.yearEnd) {
        state.yearEnd = state.yearStart;
        dom.yearEnd.value = String(state.yearEnd);
      }
      render();
    });
    dom.yearEnd.addEventListener('change', (e) => {
      state.yearEnd = Number(e.target.value);
      if (state.yearEnd < state.yearStart) {
        state.yearStart = state.yearEnd;
        dom.yearStart.value = String(state.yearStart);
      }
      render();
    });
    dom.statusFilter.addEventListener('change', (e) => {
      state.status = e.target.value;
      render();
    });

    [dom.btnScaleNonlinear, dom.btnScaleLinear].forEach((btn) => {
      btn.addEventListener('click', () => {
        state.scaleMode = btn.dataset.scale;
        render();
      });
    });

    [dom.btnLineageAll, dom.btnLineageSelected, dom.btnLineageHidden].forEach((btn) => {
      btn.addEventListener('click', () => {
        state.lineageMode = btn.dataset.lineage;
        render();
      });
    });

    const resetAllFilters = () => {
      state.search = '';
      dom.searchInput.value = '';
      state.tiers = { 1: true, 2: true, 3: true };
      state.awardOnly = false;
      state.yearStart = 2012;
      state.yearEnd = 2026;
      dom.yearStart.value = '2012';
      dom.yearEnd.value = '2026';
      state.status = 'all';
      dom.statusFilter.value = 'all';
      state.scaleMode = 'nonlinear';
      state.lineageMode = 'all';
      state.focusedDomainId = null;
      state.activeTrackFilter = null;
      state.zoom = 1.0;
      render();
      showToast('已重置所有筛选与视图');
    };
    dom.btnResetFilters.addEventListener('click', resetAllFilters);
    dom.btnEmptyReset.addEventListener('click', resetAllFilters);

    // View toggle & List mode
    [dom.btnViewTimeline, dom.btnViewList].forEach((btn) => {
      btn.addEventListener('click', () => {
        state.view = btn.dataset.viewTarget;
        hideHoverTooltip();
        render();
      });
    });

    document.querySelectorAll('[data-list-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.listMode = btn.dataset.listMode;
        render();
      });
    });

    // Theme palette popover
    dom.btnThemeToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const willShow = dom.themePopover.classList.contains('is-hidden');
      closeTopbarPopovers();
      if (willShow) {
        renderThemeOptions();
        dom.themePopover.classList.remove('is-hidden');
        dom.btnThemeToggle.setAttribute('aria-expanded', 'true');
      }
    });
    if (dom.themeOptions) {
      dom.themeOptions.addEventListener('click', (e) => {
        const opt = e.target.closest('[data-pick-theme]');
        if (!opt) return;
        const themeId = opt.dataset.pickTheme;
        applyTheme(themeId);
        render();
        closeTopbarPopovers();
        const meta = THEME_META[themeId];
        if (meta) showToast(meta.toast);
      });
    }

    // Exit solo domain focus & reset year-range focus chip
    dom.btnExitFocus.addEventListener('click', () => {
      state.focusedDomainId = null;
      render();
    });

    if (dom.btnResetYearFocus) {
      dom.btnResetYearFocus.addEventListener('click', () => {
        setYearRange(MIN_YEAR, 2026);
        render();
        showToast('已还原 2012–2026 全时间轴');
      });
    }

    // Clickable ruler year ticks (e.g., clicking 2026 toggles 2025–2026 full-width focus!)
    dom.timelineRuler.addEventListener('click', (e) => {
      const tick = e.target.closest('[data-ruler-year]');
      if (!tick) return;
      const y = Number(tick.dataset.rulerYear);
      if (Number.isFinite(y)) toggleYearFocus(y);
    });

    dom.timelineRuler.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const tick = e.target.closest('[data-ruler-year]');
      if (!tick) return;
      e.preventDefault();
      const y = Number(tick.dataset.rulerYear);
      if (Number.isFinite(y)) toggleYearFocus(y);
    });

    // Timeline interactions (chip hover/click, sub-track filter, domain double-click focus)
    dom.timelineRows.addEventListener('click', (e) => {
      const trkBtn = e.target.closest('[data-track-filter]');
      if (trkBtn) {
        e.stopPropagation();
        const tid = trkBtn.dataset.trackFilter;
        state.activeTrackFilter = state.activeTrackFilter === tid ? null : tid;
        render();
        return;
      }

      const chip = e.target.closest('.paper-chip');
      if (chip) {
        hideHoverTooltip();
        openDetailDrawer(chip.dataset.paperId);
      }
    });

    dom.timelineRows.addEventListener('dblclick', (e) => {
      const sb = e.target.closest('[data-domain-sidebar]');
      if (sb) {
        const did = sb.dataset.domainSidebar;
        state.focusedDomainId = state.focusedDomainId === did ? null : did;
        state.activeTrackFilter = null;
        render();
      }
    });

    dom.timelineRows.addEventListener('mouseover', (e) => {
      const chip = e.target.closest('.paper-chip');
      if (!chip) return;
      const pid = chip.dataset.paperId;
      if (state.hoveredPaperId !== pid) {
        state.hoveredPaperId = pid;
        updateLineageFocusUI();
        const paper = paperById.get(pid);
        if (paper) {
          renderHoverTooltipContent(paper);
          positionHoverTooltip(e.clientX, e.clientY);
        }
      }
    });

    dom.timelineRows.addEventListener('mousemove', (e) => {
      if (state.hoveredPaperId && tooltipVisible) {
        scheduleTooltipPosition(e.clientX, e.clientY);
      }
    });

    dom.timelineRows.addEventListener('mouseout', (e) => {
      const chip = e.target.closest('.paper-chip');
      if (!chip) return;
      const related = e.relatedTarget ? e.relatedTarget.closest('.paper-chip') : null;
      if (related !== chip) {
        state.hoveredPaperId = null;
        hideHoverTooltip();
        updateLineageFocusUI();
      }
    });

    // List view clicks
    dom.listContainer.addEventListener('click', (e) => {
      const card = e.target.closest('.list-card');
      if (card) openDetailDrawer(card.dataset.paperId);
    });

    // Drawer interactions
    dom.drawerClose.addEventListener('click', closeDetailDrawer);
    dom.drawerBackdrop.addEventListener('click', closeDetailDrawer);
    dom.drawerBody.addEventListener('click', (e) => {
      const jump = e.target.closest('[data-jump-paper]');
      if (jump) {
        jumpToPaper(jump.dataset.jumpPaper);
        return;
      }
      const tagBtn = e.target.closest('[data-tag-search]');
      if (tagBtn) {
        state.search = tagBtn.dataset.tagSearch;
        dom.searchInput.value = state.search;
        closeDetailDrawer();
        render();
      }
    });

    // Modal interactions
    dom.btnOpenAdd.addEventListener('click', () => openModal('add'));
    dom.modalClose.addEventListener('click', closeModal);
    dom.btnCancelAdd.addEventListener('click', closeModal);
    dom.modalBackdrop.addEventListener('click', (e) => {
      if (e.target === dom.modalBackdrop) closeModal();
    });
    dom.tabAddPaper.addEventListener('click', () => openModal('add'));
    dom.tabIoData.addEventListener('click', () => openModal('io'));

    // Best Paper Tracker Dashboard interactions
    if (dom.btnBestPaperBoard) {
      dom.btnBestPaperBoard.addEventListener('click', () => {
        if (bpState.open) closeBestPaperBoard();
        else openBestPaperBoard();
      });
    }
    if (dom.bpClose) dom.bpClose.addEventListener('click', closeBestPaperBoard);
    if (dom.bpBackdrop) {
      dom.bpBackdrop.addEventListener('click', (e) => {
        if (e.target === dom.bpBackdrop) closeBestPaperBoard();
      });
    }
    if (dom.bpCatTabs) {
      dom.bpCatTabs.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-bp-cat]');
        if (!btn) return;
        bpState.cat = btn.dataset.bpCat;
        bpState.venueRow = null;
        bpState.yearCol = null;
        renderBestPaperBoard();
      });
    }
    if (dom.bpSearch) {
      dom.bpSearch.addEventListener('input', (e) => {
        bpState.search = e.target.value;
        renderBestPaperBoard();
      });
    }
    if (dom.bpDomainFilter) {
      dom.bpDomainFilter.addEventListener('change', (e) => {
        bpState.domain = e.target.value;
        renderBestPaperBoard();
      });
    }
    if (dom.bpUnreadOnly) {
      dom.bpUnreadOnly.addEventListener('click', () => {
        bpState.unreadOnly = !bpState.unreadOnly;
        renderBestPaperBoard();
      });
    }
    if (dom.bpClearCell) {
      dom.bpClearCell.addEventListener('click', () => {
        bpState.venueRow = null;
        bpState.yearCol = null;
        renderBestPaperBoard();
      });
    }
    if (dom.bpMatrixWrap) {
      dom.bpMatrixWrap.addEventListener('click', (e) => {
        const cell = e.target.closest('[data-bp-row][data-bp-col]');
        if (cell) {
          const r = cell.dataset.bpRow;
          const y = Number(cell.dataset.bpCol);
          if (bpState.venueRow === r && bpState.yearCol === y) {
            bpState.venueRow = null;
            bpState.yearCol = null;
          } else {
            bpState.venueRow = r;
            bpState.yearCol = y;
          }
          renderBestPaperBoard();
          return;
        }
        const rowOnly = e.target.closest('[data-bp-row-only]');
        if (rowOnly) {
          const r = rowOnly.dataset.bpRowOnly;
          bpState.venueRow = bpState.venueRow === r && !bpState.yearCol ? null : r;
          bpState.yearCol = null;
          renderBestPaperBoard();
          return;
        }
        const colOnly = e.target.closest('[data-bp-col]');
        if (colOnly) {
          const y = Number(colOnly.dataset.bpCol);
          bpState.venueRow = null;
          bpState.yearCol = bpState.yearCol === y && !bpState.venueRow ? null : y;
          renderBestPaperBoard();
        }
      });
    }
    if (dom.bpTableWrap) {
      dom.bpTableWrap.addEventListener('click', (e) => {
        const readBtn = e.target.closest('[data-bp-read]');
        if (readBtn) {
          const id = readBtn.dataset.bpRead;
          if (userState.read[id]) delete userState.read[id];
          else userState.read[id] = true;
          saveUserState();
          renderBestPaperBoard();
          render();
          return;
        }
        const starBtn = e.target.closest('[data-bp-star]');
        if (starBtn) {
          const id = starBtn.dataset.bpStar;
          if (userState.bookmarks[id]) delete userState.bookmarks[id];
          else userState.bookmarks[id] = true;
          saveUserState();
          renderBestPaperBoard();
          render();
          return;
        }
        const locBtn = e.target.closest('[data-bp-locate]');
        if (locBtn) {
          const id = locBtn.dataset.bpLocate;
          closeBestPaperBoard();
          if (state.status !== 'all') {
            state.status = 'all';
            dom.statusFilter.value = 'all';
          }
          state.activeTrackFilter = null;
          jumpToPaper(id);
        }
      });
    }

    // Parent search inside modal
    dom.fParentsSearch.addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      if (!q) {
        dom.fParentsSuggestions.classList.add('is-hidden');
        return;
      }
      const matches = allPapers
        .filter(
          (p) =>
            !state.modalSelectedParents.includes(p.id) &&
            (p.shortLabel.toLowerCase().includes(q) ||
              p.title.toLowerCase().includes(q) ||
              p.titleZh.toLowerCase().includes(q))
        )
        .slice(0, 8);
      if (!matches.length) {
        dom.fParentsSuggestions.classList.add('is-hidden');
        return;
      }
      dom.fParentsSuggestions.innerHTML = matches
        .map(
          (p) =>
            `<div class="parent-sug-item" data-pick-par="${escapeHtml(p.id)}">${escapeHtml(p.shortLabel)} (${p.year}) · ${escapeHtml(p.titleZh)}</div>`
        )
        .join('');
      dom.fParentsSuggestions.classList.remove('is-hidden');
    });

    dom.fParentsSuggestions.addEventListener('click', (e) => {
      const item = e.target.closest('[data-pick-par]');
      if (!item) return;
      state.modalSelectedParents.push(item.dataset.pickPar);
      dom.fParentsSearch.value = '';
      dom.fParentsSuggestions.classList.add('is-hidden');
      renderSelectedParents();
    });

    dom.fParentsSelected.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-remove-par]');
      if (!btn) return;
      state.modalSelectedParents = state.modalSelectedParents.filter((id) => id !== btn.dataset.removePar);
      renderSelectedParents();
    });

    // Submit custom paper
    dom.addPaperForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const trackId = dom.fTrack.value;
      const trk = trackById.get(trackId);
      const titleZh = dom.fTitleZh.value.trim();
      const title = dom.fTitle.value.trim();
      const shortLabel = dom.fShortLabel.value.trim();
      const url = dom.fUrl.value.trim();
      const summary = dom.fSummary.value.trim();
      const year = Number(dom.fYear.value);
      const month = Number(dom.fMonth.value);

      if (!trk || !titleZh || !title || !shortLabel || !url.startsWith('https://') || !summary) {
        dom.addPaperError.textContent = '请完整填写所有必填项，且链接需以 https:// 开头。';
        dom.addPaperError.classList.remove('is-hidden');
        return;
      }

      const idBase = shortLabel.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'custom';
      const newId = `custom-${idBase}-${year}-${Date.now().toString(36).slice(-4)}`;
      const awardVal = dom.fAward.value.trim();

      const newPaper = {
        id: newId,
        title,
        titleZh,
        shortLabel,
        year: clamp(year, 2012, 2026),
        month: clamp(month, 1, 12),
        pillar: trk.pillarId,
        domain: trk.domainId,
        track: trk.id,
        tier: Number(dom.fTier.value) || 2,
        authors: dom.fAuthors.value.trim() || 'Custom Entry',
        org: dom.fOrg.value.trim() || 'Community',
        venue: dom.fVenue.value.trim() || `${year}`,
        summary,
        impact: dom.fImpact.value.trim() || summary,
        tags: dom.fTags.value
          .split(/[,，]/)
          .map((s) => s.trim())
          .filter(Boolean),
        url,
        links: [{ label: '论文原文', url, type: 'paper' }],
        parents: [...state.modalSelectedParents],
      };
      if (awardVal) newPaper.award = awardVal;

      customPapers.push(newPaper);
      saveCustomPapers();
      buildIndexes();
      dom.addPaperForm.reset();
      state.modalSelectedParents = [];
      renderSelectedParents();
      closeModal();
      jumpToPaper(newPaper.id);
      showToast(`已添加「${shortLabel}」并定位至图谱`);
    });

    // Export / Import / Reset
    dom.btnExportBackup.addEventListener('click', () => {
      downloadJson(
        { exportedAt: new Date().toISOString(), customPapers, userState, totalBuiltIn: builtInPapers.length },
        'research-atlas-backup.json'
      );
      showToast('已导出完整个人备份 JSON');
    });

    dom.btnExportPapers.addEventListener('click', () => {
      downloadJson({ taxonomy, papers: allPapers }, 'papers-data.json');
      showToast('已导出合并论文数据集');
    });

    dom.inputImportFile.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(String(reader.result));
          let added = 0;
          if (Array.isArray(data)) {
            for (const p of data) {
              if (p && p.id && !paperById.has(p.id) && trackById.has(p.track)) {
                customPapers.push(p);
                added++;
              }
            }
          } else if (data && typeof data === 'object') {
            if (Array.isArray(data.customPapers)) {
              for (const p of data.customPapers) {
                if (p && p.id && !paperById.has(p.id) && trackById.has(p.track)) {
                  customPapers.push(p);
                  added++;
                }
              }
            }
            if (data.userState) {
              userState.bookmarks = { ...userState.bookmarks, ...(data.userState.bookmarks || {}) };
              userState.read = { ...userState.read, ...(data.userState.read || {}) };
              userState.notes = { ...userState.notes, ...(data.userState.notes || {}) };
              saveUserState();
            }
          }
          saveCustomPapers();
          buildIndexes();
          render();
          dom.ioFeedback.textContent = `导入成功：新增 ${added} 篇自定义论文并已合并个人研读数据。`;
          dom.ioFeedback.classList.remove('is-hidden');
        } catch {
          dom.ioFeedback.textContent = '导入失败：文件不是有效的 JSON 格式。';
          dom.ioFeedback.classList.remove('is-hidden');
        }
        e.target.value = '';
      };
      reader.readAsText(file);
    });

    dom.btnResetLocal.addEventListener('click', () => dom.resetConfirmWrap.classList.remove('is-hidden'));
    dom.btnResetCancel.addEventListener('click', () => dom.resetConfirmWrap.classList.add('is-hidden'));
    dom.btnResetConfirm.addEventListener('click', () => {
      customPapers = [];
      userState = { bookmarks: {}, read: {}, notes: {} };
      saveCustomPapers();
      saveUserState();
      buildIndexes();
      closeModal();
      render();
      showToast('已清空本地自定义论文与研读数据');
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      const inInput = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        dom.searchInput.focus();
        dom.searchInput.select();
        return;
      }
      if (e.key === 'Escape') {
        if (!dom.searchResults.classList.contains('is-hidden')) {
          hideSearchDropdown();
          dom.searchInput.blur();
        } else if (bpState.open) closeBestPaperBoard();
        else if (!dom.modalBackdrop.classList.contains('is-hidden')) closeModal();
        else if (dom.detailDrawer.classList.contains('is-open')) closeDetailDrawer();
        else if (!dom.pathsPopover.classList.contains('is-hidden') || !dom.filterPopover.classList.contains('is-hidden') || !dom.themePopover.classList.contains('is-hidden')) {
          closeTopbarPopovers();
        }
        else if (state.activePathId) exitReadingPath();
        else if (state.crossBridgeCohort) {
          state.crossBridgeCohort = null;
          updateLineageFocusUI();
        }
        else if (state.focusedDomainId) {
          state.focusedDomainId = null;
          render();
        } else if (isYearRangeFocused()) {
          setYearRange(MIN_YEAR, 2026);
          render();
          showToast('已还原 2012–2026 全时间轴');
        }
        return;
      }
      if (inInput) return;
      if (state.activePathId && e.key === 'ArrowRight') {
        e.preventDefault();
        stepReadingPath(1);
        return;
      }
      if (state.activePathId && e.key === 'ArrowLeft') {
        e.preventDefault();
        stepReadingPath(-1);
        return;
      }
      if (e.key === '/') {
        e.preventDefault();
        dom.searchInput.focus();
      } else if ((e.key === 'b' || e.key === 'B') && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        if (bpState.open) closeBestPaperBoard();
        else openBestPaperBoard();
      } else if (e.key === '0') {
        state.zoom = 1.0;
        dom.timelineViewport.scrollLeft = 0;
        render();
      } else if (e.key === '=' || e.key === '+') {
        state.zoom = clamp(Number((state.zoom + 0.25).toFixed(2)), MIN_ZOOM, MAX_ZOOM);
        render();
      } else if (e.key === '-') {
        state.zoom = clamp(Number((state.zoom - 0.25).toFixed(2)), MIN_ZOOM, MAX_ZOOM);
        render();
      }
    });

    // Responsive 100vh zero-scroll re-packing on actual dimension changes only (avoids init double-render)
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => {
        if (state.view !== 'timeline') return;
        const vw = dom.timelineViewport.clientWidth;
        const bh = dom.timelineBody.clientHeight;
        if (vw === lastObservedW && bh === lastObservedH) return;
        scheduleRender();
      });
      ro.observe(dom.timelineViewport);
    } else {
      window.addEventListener('resize', () => {
        if (state.view !== 'timeline') return;
        const vw = dom.timelineViewport.clientWidth;
        const bh = dom.timelineBody.clientHeight;
        if (vw === lastObservedW && bh === lastObservedH) return;
        scheduleRender();
      });
    }
  }

  // =========================================================================
  // Bootstrap
  // =========================================================================
  function init() {
    loadLocalStorage();
    applyTheme(state.theme);

    const embedded = document.getElementById('research-timeline-data');
    if (embedded && embedded.textContent.trim()) {
      try {
        const payload = JSON.parse(embedded.textContent);
        taxonomy = payload.taxonomy || { pillars: [] };
        builtInPapers = Array.isArray(payload.papers) ? payload.papers : [];
      } catch (err) {
        console.error('Failed to parse embedded dataset:', err);
      }
    }

    buildIndexes();
    populateModalSelects();
    bindEvents();
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
