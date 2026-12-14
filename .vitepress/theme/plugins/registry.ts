// 插件落地页的**结构化**数据（配色、截图、下载链接、特性数量）。
// 文案在 `.vitepress/theme/locales/<lang>.json` 的 `pluginLanding.<key>` 下。

export type PluginLandingKey =
  | 'otools-git'
  | 'otools-dbm'
  | 'otools-term'
  | 'otools-mqtt'
  | 'otools-ftp'
  | 'otools-servrun'
  | 'otools-scrcpy'
  | 'otools-puter-ps'
  | 'otools-puter-3d'
  | 'otools-puter-documents'
  | 'otools-puter-spreadsheet'
  | 'otools-puter-presentation'
  | 'otools-puter-audio'
  | 'otools-video'
  | 'otools-cadcraft'
  | 'otools-pdfcraft'
  | 'otools-designcraft'
  | 'otools-vectorcraft'
  | 'otools-filmcraft'
  | 'otools-effectcraft'
  | 'facepack'
  | 'faith-gongde-plus'
  | 'gif'
  | 'kelp-qrcode'
  | 'mind-map-free'
  | 'otools-ai-switch'
  | 'otools-aigv'
  | 'otools-aimp'
  | 'otools-almanac'
  | 'otools-audio'
  | 'otools-cad-viewer'
  | 'otools-cftunnel'
  | 'otools-clipboard'
  | 'otools-colorpicker'
  | 'otools-concat'
  | 'otools-compositor'
  | 'otools-container'
  | 'otools-crop'
  | 'otools-cutout'
  | 'otools-daymark'
  | 'otools-disk'
  | 'otools-doudizhu'
  | 'otools-download'
  | 'otools-draftcalc'
  | 'otools-easel'
  | 'otools-easywsl'
  | 'otools-excalidraw'
  | 'otools-fanyi'
  | 'otools-feixingqi'
  | 'otools-figcraft'
  | 'otools-fileshare'
  | 'otools-fishing'
  | 'otools-gomoku'
  | 'otools-github'
  | 'otools-http'
  | 'otools-idescriptor'
  | 'otools-idphoto'
  | 'otools-image-tools'
  | 'otools-imagehost'
  | 'otools-jimao'
  | 'otools-kakatie'
  | 'otools-live'
  | 'otools-lingchat'
  | 'otools-linuxdo'
  | 'otools-localsend'
  | 'otools-mac-helper'
  | 'otools-markdown'
  | 'otools-microvm'
  | 'otools-nav'
  | 'otools-ngork'
  | 'otools-notes'
  | 'otools-ollama'
  | 'otools-os-helper'
  | 'otools-pakcap'
  | 'otools-period'
  | 'otools-photocraft'
  | 'otools-pic-collage'
  | 'otools-portkill'
  | 'otools-princess'
  | 'otools-puter-video'
  | 'otools-rates'
  | 'otools-recording'
  | 'otools-regex'
  | 'otools-releasehub'
  | 'otools-rscode'
  | 'otools-remotecrl'
  | 'otools-reqwall'
  | 'otools-resume-helper'
  | 'otools-screendraw'
  | 'otools-seal-play'
  | 'otools-snake'
  | 'otools-soundcraft'
  | 'otools-spacelens'
  | 'otools-sslgo'
  | 'otools-starfish'
  | 'otools-stock'
  | 'otools-tangshi'
  | 'otools-toonflow'
  | 'otools-tts'
  | 'otools-uniplayer'
  | 'otools-v2ex'
  | 'otools-vm'
  | 'otools-weiqi'
  | 'otools-xiangqi'
  | 'otools-yoyomusic'
  | 'otools-ziplark'
  | 'otools-zitext'
  | 'otools-wish-book'
  | 'photopea-editor'  | 'facepack'
  | 'faith-gongde-plus'
  | 'gif'
  | 'kelp-qrcode'
  | 'mind-map-free'
  | 'photopea-editor'  | 'otools-lightcraft';

export interface PluginLandingMeta {
  /** 展示名（品牌名不翻译） */
  name: string;
  /** 主题色（渐变起止） */
  colors: [string, string];
  /** 独立版下载地址（otools-publish 的版本化 tag）；plugin-only 插件为 '' */
  releases: string;
  /** 截图场景（文件位于 /public/plugins/<key>/<scene>-{light,dark}.webp） */
  screenshots: Array<{ key: string; label: string }>;
  /** 首页高亮点数量（文案在 locale 里） */
  highlights: string[];
  /** 功能特性；带 `shot` 的特性会在「功能实景」区以「图文交替」形式展示 */
  features: Array<{ key: string; shot?: string }>;
  /** 是否提供独立 APP 版下载；缺省 / true = 提供。puter 插件与 video 目前只上插件市场。 */
  standalone?: boolean;
  /**
   * 截图固定用暗黑版（网页亮色也显示暗黑截图）。
   * 创作类软件（修图 / 3D / 音频 / 视频）的行业惯例就是暗色界面——PS、Premiere、
   * Blender、各 DAW 莫不如此，亮色 UI 反而像换了个产品。故这些插件只拍暗黑场景，
   * 且不随站点明暗切换。办公类（documents/spreadsheet/presentation）不设此标记，
   * 继续跟随站点主题。
   */
  forceDarkShot?: boolean;
  /**
   * 该插件**实际拥有**的逐语言截图语种。
   * ⚠️ 落地页/首页是深色，组件固定取 `<scene>-<lang>-dark.webp`；
   * 若某个语种没有对应文件，浏览器会先发一个 404 再回退 neutral 副本
   * （观感无碍，但控制台会留一堆 404）。
   * 因此这里显式登记能力：
   *   · 工具类插件（git/dbm/term/mqtt/ftp/servrun/scrcpy）拍了 8 语言；
   *   · craft 系与 puter 系只拍了 zh-CN / en-US（缺省值）。
   * 组件据此**在渲染前就选好语种**，不请求不存在的文件。
   */
  shotLangs?: string[];
}

// ⚠️ 主题色必须逐段对齐 `public/plugin-logos/<key>.svg` 里的渐变 stop：
// 落地页 hero、功能图标、下载卡、首页 tab 全吃这一份数据，手写十六进制一旦
// 和 logo 漂移（git 就漂过：logo 是橙红，页面是深蓝），整页会像换了个产品。
// 新增插件时先读 logo 的 `stop-color` 再在这里登记，不要凭印象填色。
export const pluginAccent = {
  home: ['#1d4ed8', '#0ea5e9'],
  git: ['#fb923c', '#dc2626'],
  dbm: ['#14b8a6', '#0f766e'],
  ssh: ['#334155', '#0f172a'],
  ftp: ['#38bdf8', '#0284c7'],
  mqtt: ['#8b5cf6', '#7c3aed'],
  servrun: ['#a78bfa', '#7c3aed'],
  scrcpy: ['#38bdf8', '#2563eb'],
  ollama: ['#7c3aed', '#a855f7'],
  audio: ['#f43f5e', '#be123c'],
  http: ['#0ea5e9', '#2563eb'],
  // puter 插件与 video 的 logo 是上游 PNG 光栅图（无渐变 stop），主题色按 logo 主色手工登记。
  'puter-ps': ['#ec4899', '#8b5cf6'],
  'puter-3d': ['#22d3ee', '#6366f1'],
  'puter-documents': ['#5b8def', '#2f5bb0'],
  'puter-spreadsheet': ['#34a853', '#1b7a3d'],
  'puter-presentation': ['#f0653a', '#b3341b'],
  'puter-audio': ['#22d3ee', '#e879f9'],
  video: ['#0ea5e9', '#7c3aed'],
  // craft 系列：cadcraft / lightcraft 的 logo 是有设计的（渐变或描边配色），
  // 主题色直接取自 logo；其余 5 个（designcraft/effectcraft/filmcraft/
  // pdfcraft/vectorcraft）目前还是占位 logo——统一的 #2563eb 圆角方块 + emoji，
  // 没有第二主色。这里以该蓝为锚点各配一个区分色，让 7 个页面不至于长得一样；
  // 等 logo 正式设计完成后，记得回来把第二色对齐新 logo。
  cadcraft: ['#5c9dd6', '#f0a03a'],
  pdfcraft: ['#2563eb', '#dc2626'],
  designcraft: ['#2563eb', '#7c3aed'],
  vectorcraft: ['#2563eb', '#0ea5e9'],
  filmcraft: ['#2563eb', '#f43f5e'],
  effectcraft: ['#2563eb', '#06b6d4'],
  lightcraft: ['#38bdf8', '#1d4ed8'],
} satisfies Record<string, [string, string]>;

const RELEASES = 'https://github.com/ootools/otools-publish/releases/tag';

export const pluginLandingMeta: Record<PluginLandingKey, PluginLandingMeta> = {
  'otools-git': {
    name: 'Git',
    colors: pluginAccent.git,
    releases: `${RELEASES}/plugin-app-otools-git-v0.2.6`,
    // files / history / terminal 三个都要进画廊并挂进功能实景：
    // 用户第一轮就点名「git 缺少文件、终端的功能实景」。terminal 是 git 插件的
    // 差异化能力（内置终端跑 git 命令），只放画廊不放实景等于白拍。
    screenshots: [
      { key: 'workspace', label: 'Workspace' },
      { key: 'files', label: 'Files' },
      { key: 'history', label: 'History' },
      { key: 'terminal', label: 'Terminal' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: 'repos', shot: 'workspace' },
      { key: 'files', shot: 'files' },
      { key: 'diff' },
      { key: 'ai' },
      { key: 'terminal', shot: 'terminal' },
    ],
    shotLangs: ['zh-CN', 'en-US', 'de-DE', 'es-ES', 'ja-JP', 'ko-KR', 'ru-RU', 'ar-SA'],
  },
  'otools-dbm': {
    name: 'DBM',
    colors: pluginAccent.dbm,
    releases: `${RELEASES}/plugin-app-otools-dbm-v0.2.4`,
    // ⚠️ 第一张用 **tables** 而不是 connections：
    // connections 只填了上方一张连接信息卡，下半屏全空；
    // tables 有 12 行真实数据 + 左侧展开的数据库/表树，也是用户点名要的形态。
    screenshots: [
      { key: 'tables', label: 'Tables' },
      { key: 'query', label: 'Query' },
      { key: 'structure', label: 'Schema' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: 'multi', shot: 'connections' },
      { key: 'query', shot: 'query' },
      { key: 'tables', shot: 'tables' },
      { key: 'backup' },
    ],
    shotLangs: ['zh-CN', 'en-US', 'de-DE', 'es-ES', 'ja-JP', 'ko-KR', 'ru-RU', 'ar-SA'],
  },
  'otools-term': {
    name: 'Term',
    colors: pluginAccent.ssh,
    releases: `${RELEASES}/plugin-app-otools-term-v0.1.4`,
    // 主图仍用已连接终端；workspace 现在是填好字段的「新建连接」弹窗实景，
    // forwarding 展示 MySQL/Redis 端口转发与 SOCKS5 代理运行状态。
    screenshots: [
      { key: 'connected', label: 'Connected' },
      { key: 'sftp', label: 'SFTP' },
      { key: 'forwarding', label: 'Forwarding' },
      { key: 'workspace', label: 'New connection' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: 'ssh', shot: 'connected' },
      { key: 'sftp', shot: 'sftp' },
      { key: 'forward', shot: 'forwarding' },
    ],
    shotLangs: ['zh-CN', 'en-US', 'de-DE', 'es-ES', 'ja-JP', 'ko-KR', 'ru-RU', 'ar-SA'],
  },
  'otools-mqtt': {
    name: 'MQTT',
    colors: pluginAccent.mqtt,
    releases: `${RELEASES}/plugin-app-otools-mqtt-v0.1.4`,
    // ⚠️ 第一张必须是 **session**（会话打开、消息流visible），这是用户明确要求的
    // （「把会话打开的那种作为主图」）。list是未打开会话的空态，
    // 大半屏是「从左侧选择连接并打开会话」的占位图。
    screenshots: [
      { key: 'session', label: 'Session' },
      { key: 'list', label: 'Connections' },
      { key: 'form', label: 'New connection' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: 'multi', shot: 'list' },
      { key: 'payload', shot: 'session' },
      { key: 'subscribe' },
    ],
    shotLangs: ['zh-CN', 'en-US', 'de-DE', 'es-ES', 'ja-JP', 'ko-KR', 'ru-RU', 'ar-SA'],
  },
  'otools-ftp': {
    name: 'FTP',
    colors: pluginAccent.ftp,
    releases: `${RELEASES}/plugin-app-otools-ftp-v0.1.3`,
    screenshots: [
      { key: 'list', label: 'Connections' },
      { key: 'browse', label: 'Browse' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: 'dual', shot: 'list' },
      { key: 'transfer', shot: 'browse' },
      { key: 'tls' },
    ],
    shotLangs: ['zh-CN', 'en-US', 'de-DE', 'es-ES', 'ja-JP', 'ko-KR', 'ru-RU', 'ar-SA'],
  },
  'otools-servrun': {
    name: 'Env',
    colors: pluginAccent.servrun,
    releases: `${RELEASES}/plugin-app-otools-servrun-v0.1.6`,
    // 用户要求「ENV 可以每个服务都截图」—— 9 个服务场景全部拍完（产物里
    // detail-* 共 9 个），画廊这里就全列出来，别只挑 3 个藏着。
    screenshots: [
      { key: 'dashboard', label: 'Dashboard' },
      { key: 'detail-nginx', label: 'Nginx' },
      { key: 'detail-mysql', label: 'MySQL' },
      { key: 'detail-php', label: 'PHP' },
      { key: 'detail-redis', label: 'Redis' },
      { key: 'detail-mongodb', label: 'MongoDB' },
      { key: 'detail-postgresql', label: 'PostgreSQL' },
      { key: 'detail-memcached', label: 'Memcached' },
      { key: 'detail-rabbitmq', label: 'RabbitMQ' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: 'services', shot: 'dashboard' },
      { key: 'vhost', shot: 'detail-nginx' },
      { key: 'php', shot: 'detail-php' },
      { key: 'detail', shot: 'detail-mysql' },
    ],
    shotLangs: ['zh-CN', 'en-US', 'de-DE', 'es-ES', 'ja-JP', 'ko-KR', 'ru-RU', 'ar-SA'],
  },
  'otools-scrcpy': {
    name: 'Android Mirror',
    colors: pluginAccent.scrcpy,
    releases: `${RELEASES}/plugin-app-otools-scrcpy-v0.3.2`,
    screenshots: [
      { key: 'devices', label: 'Devices' },
      { key: 'mirror', label: 'Mirror' },
      { key: 'files', label: 'File browser' },
      { key: 'apps', label: 'Apps' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: 'mirror', shot: 'mirror' },
      { key: 'control', shot: 'devices' },
      { key: 'wireless' },
    ],
    shotLangs: ['zh-CN', 'en-US', 'de-DE', 'es-ES', 'ja-JP', 'ko-KR', 'ru-RU', 'ar-SA'],
  },

  // ── puter 插件（只提供插件，不发布独立 APP：standalone=false）──────────────
  // 截图管线：scripts/puter-shots/capture.mjs。每个插件 2~3 个场景，
  // 全部是「正在干活」的真实工作画面（打开模板 / 示例工程 / 新建文档后的编辑器态），
  // 不留欢迎屏充数——用户 2026-10-16 明确要求「不要都是欢迎屏幕，要有正在编辑的」。
  'otools-puter-ps': {
    name: 'Photo Studio',
    colors: pluginAccent['puter-ps'],
    releases: '',
    standalone: false,
    forceDarkShot: true,
    screenshots: [
      { key: 'edit', label: 'Editing' },
      { key: 'blank', label: 'New canvas' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: 'edit', shot: 'edit' },
      { key: 'layers' },
      { key: 'filters' },
      { key: 'export', shot: 'blank' },
    ],
  },
  'otools-puter-3d': {
    name: '3D Studio',
    colors: pluginAccent['puter-3d'],
    releases: '',
    standalone: false,
    forceDarkShot: true,
    screenshots: [
      { key: 'layout', label: 'Layout' },
      { key: 'shading', label: 'Shading' },
      { key: 'geo-nodes', label: 'Geometry Nodes' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: 'scene', shot: 'layout' },
      { key: 'model', shot: 'geo-nodes' },
      { key: 'material', shot: 'shading' },
      { key: 'animate' },
    ],
  },
  'otools-puter-documents': {
    name: 'Documents',
    colors: pluginAccent['puter-documents'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'report', label: 'Report' },
      { key: 'resume', label: 'Resume' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: 'edit', shot: 'report' },
      { key: 'format' },
      { key: 'export', shot: 'resume' },
      { key: 'local' },
    ],
  },
  'otools-puter-spreadsheet': {
    name: 'Spreadsheet',
    colors: pluginAccent['puter-spreadsheet'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'sample', label: 'Sample budget' },
      { key: 'budget', label: 'Budget template' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: 'grid', shot: 'sample' },
      { key: 'formula' },
      { key: 'chart', shot: 'budget' },
      { key: 'import' },
    ],
  },
  'otools-puter-presentation': {
    name: 'Presentation',
    colors: pluginAccent['puter-presentation'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'story', label: 'The big idea' },
      { key: 'pitch', label: 'The pitch' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: 'slide', shot: 'story' },
      { key: 'design', shot: 'pitch' },
      { key: 'animate' },
      { key: 'present' },
    ],
  },
  'otools-puter-audio': {
    name: 'Audio Studio',
    colors: pluginAccent['puter-audio'],
    releases: '',
    standalone: false,
    forceDarkShot: true,
    screenshots: [
      { key: 'session', label: 'Multitrack' },
      { key: 'waveform', label: 'Waveform' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: 'edit', shot: 'session' },
      { key: 'tracks' },
      { key: 'effects', shot: 'waveform' },
      { key: 'export' },
    ],
  },
  'otools-video': {
    name: 'Video Studio',
    colors: pluginAccent.video,
    releases: '',
    standalone: false,
    forceDarkShot: true,
    screenshots: [
      { key: 'template', label: 'Template project' },
      { key: 'editor', label: 'New project' },
      { key: 'text', label: 'Text track' },
      { key: 'seek', label: 'Playhead at 2/3' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: 'edit', shot: 'template' },
      { key: 'timeline', shot: 'editor' },
      { key: 'text', shot: 'text' },
      { key: 'seek', shot: 'seek' },
      { key: 'effects' },
      { key: 'export' },
    ],
  },
  // ── craft 系列（Rust→WASM，纯插件，无独立 APP）──────────────────────────
  // 截图由 scripts/craft-shots/capture.mjs 产出（场景 = URL query，egui canvas
  // 无法用 DOM 交互造场景）。
  'otools-cadcraft': {
    name: 'CADCraft',
    colors: pluginAccent.cadcraft,
    releases: '',
    standalone: false,
    forceDarkShot: true,
    screenshots: [
      { key: 'sample', label: 'Sample drawing' },
      { key: 'blank', label: 'New drawing' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: 'drafting', shot: 'sample' },
      { key: 'command' },
      { key: 'layers', shot: 'blank' },
      { key: 'dxf' },
    ],
  },
  'otools-pdfcraft': {
    name: 'PdfCraft',
    colors: pluginAccent.pdfcraft,
    releases: '',
    standalone: false,
    forceDarkShot: true,
    screenshots: [
      { key: 'view', label: 'Reading a document' },
      { key: 'open', label: 'Open document' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: 'read', shot: 'view' },
      { key: 'organize', shot: 'open' },
      { key: 'secure' },
      { key: 'form' },
    ],
  },
  'otools-designcraft': {
    name: 'DesignCraft',
    colors: pluginAccent.designcraft,
    releases: '',
    standalone: false,
    forceDarkShot: true,
    screenshots: [
      { key: 'sample', label: 'Sample document' },
      { key: 'blank', label: 'New document' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: 'grid', shot: 'sample' },
      { key: 'styles' },
      { key: 'master', shot: 'blank' },
      { key: 'export' },
    ],
  },
  'otools-vectorcraft': {
    name: 'VectorCraft',
    colors: pluginAccent.vectorcraft,
    releases: '',
    standalone: false,
    forceDarkShot: true,
    screenshots: [
      { key: 'artwork', label: 'Sample artwork' },
      { key: 'blank', label: 'New canvas' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: 'pen', shot: 'artwork' },
      { key: 'boolean' },
      { key: 'gradient', shot: 'artwork' },
      { key: 'svg', shot: 'blank' },
    ],
  },
  'otools-filmcraft': {
    name: 'FilmCraft',
    colors: pluginAccent.filmcraft,
    releases: '',
    standalone: false,
    forceDarkShot: true,
    screenshots: [
      { key: 'demo', label: 'Demo project' },
      { key: 'blank', label: 'New project' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: 'timeline', shot: 'demo' },
      { key: 'transitions' },
      { key: 'color', shot: 'blank' },
      { key: 'audio' },
    ],
  },
  'otools-effectcraft': {
    name: 'EffectCraft',
    colors: pluginAccent.effectcraft,
    releases: '',
    standalone: false,
    forceDarkShot: true,
    screenshots: [
      { key: 'demo', label: 'Demo composition' },
      { key: 'home', label: 'Welcome screen' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: 'comp', shot: 'demo' },
      { key: 'keyframe' },
      { key: 'effects' },
      { key: 'render' },
    ],
  },
  'otools-lightcraft': {
    name: 'LightCraft',
    colors: pluginAccent.lightcraft,
    releases: '',
    standalone: false,
    forceDarkShot: true,
    screenshots: [
      { key: 'demo', label: 'Demo library' },
      { key: 'library', label: 'Imported photos' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: 'library', shot: 'library' },
      { key: 'develop', shot: 'demo' },
      { key: 'raw' },
      { key: 'export' },
    ],
  },
  'facepack': {
    name: 'Facepack',
    colors: ['#6366f1', '#22d3ee'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '表情搜索', shot: 'overview' },
      { key: '空白制作', shot: 'active' },
      { key: 'try' },
    ],
  },
  'faith-gongde-plus': {
    name: '功德+1',
    colors: ['#f97316', '#db2777'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '木鱼', shot: 'overview' },
      { key: '祈福', shot: 'active' },
      { key: 'try' },
    ],
  },
  'gif': {
    name: 'GIF',
    colors: ['#0ea5e9', '#2563eb'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '项目', shot: 'overview' },
      { key: '素材', shot: 'active' },
      { key: 'try' },
    ],
  },
  'kelp-qrcode': {
    name: 'QRCode',
    colors: ['#8b5cf6', '#6366f1'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '编码内容', shot: 'overview' },
      { key: '样式', shot: 'active' },
      { key: 'try' },
    ],
  },
  'mind-map-free': {
    name: '思维导图',
    colors: ['#14b8a6', '#0f766e'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '大纲', shot: 'overview' },
      { key: '主题', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-ai-switch': {
    name: 'AI Switch · AI本地网关',
    colors: ['#f43f5e', '#be123c'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '模型路由', shot: 'overview' },
      { key: '连接池', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-aigv': {
    name: 'Novella Studio',
    colors: ['#eab308', '#f97316'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '项目', shot: 'overview' },
      { key: '角色', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-aimp': {
    name: 'AIMP Writer',
    colors: ['#3b82f6', '#8b5cf6'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '选题策划', shot: 'overview' },
      { key: '文章列表', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-almanac': {
    name: 'Chronos Almanac',
    colors: ['#06b6d4', '#0ea5e9'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '万年历', shot: 'overview' },
      { key: '节气', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-audio': {
    name: 'AudioLab',
    colors: ['#6366f1', '#22d3ee'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '素材库', shot: 'overview' },
      { key: '轨道', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-cad-viewer': {
    name: 'CAD 查看器',
    colors: ['#f97316', '#db2777'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '图层', shot: 'overview' },
      { key: '布局', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-cftunnel': {
    name: 'CFTunnel',
    colors: ['#8b5cf6', '#6366f1'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '隧道', shot: 'overview' },
      { key: '公共主机名', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-clipboard': {
    name: 'Clipboard History',
    colors: ['#14b8a6', '#0f766e'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '历史', shot: 'overview' },
      { key: '收藏', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-colorpicker': {
    name: 'Color Picker',
    colors: ['#f43f5e', '#be123c'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '取色器', shot: 'overview' },
      { key: '颜色库', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-concat': {
    name: 'Concat',
    colors: ['#eab308', '#f97316'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '素材库', shot: 'overview' },
      { key: '时间线', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-compositor': {
    name: '合成器专业版',
    colors: ['#3b82f6', '#8b5cf6'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '合成', shot: 'overview' },
      { key: '素材', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-container': {
    name: 'Podman Container',
    colors: ['#06b6d4', '#0ea5e9'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '容器', shot: 'overview' },
      { key: '镜像', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-crop': {
    name: 'CropStudio',
    colors: ['#6366f1', '#22d3ee'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '框选截图', shot: 'overview' },
      { key: '标注', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-cutout': {
    name: '抠图',
    colors: ['#f97316', '#db2777'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '选择图片', shot: 'overview' },
      { key: '原图对比', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-daymark': {
    name: 'Daymark',
    colors: ['#0ea5e9', '#2563eb'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '倒数日', shot: 'overview' },
      { key: '日历', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-disk': {
    name: 'DiskCleaner',
    colors: ['#f43f5e', '#be123c'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '总览', shot: 'overview' },
      { key: '开发缓存', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-doudizhu': {
    name: 'Fight the Landlord',
    colors: ['#eab308', '#f97316'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '牌桌', shot: 'overview' },
      { key: '记牌器', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-download': {
    name: 'Download',
    colors: ['#3b82f6', '#8b5cf6'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '全部任务', shot: 'overview' },
      { key: '下载中', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-draftcalc': {
    name: 'Draft Calculator',
    colors: ['#06b6d4', '#0ea5e9'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '稿纸', shot: 'overview' },
      { key: '算式', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-easel': {
    name: 'Easel',
    colors: ['#6366f1', '#22d3ee'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '账号画像', shot: 'overview' },
      { key: '选题', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-easywsl': {
    name: 'EasyWSL',
    colors: ['#f97316', '#db2777'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '发行版', shot: 'overview' },
      { key: '资源配置', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-excalidraw': {
    name: 'Excalidraw',
    colors: ['#8b5cf6', '#6366f1'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '选择', shot: 'overview' },
      { key: '矩形', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-fanyi': {
    name: 'Fanyi',
    colors: ['#14b8a6', '#0f766e'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '聚合翻译', shot: 'overview' },
      { key: '收藏', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-feixingqi': {
    name: 'Aeroplane Chess',
    colors: ['#f43f5e', '#be123c'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '棋盘', shot: 'overview' },
      { key: '玩家', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-figcraft': {
    name: 'FigCraft',
    colors: ['#eab308', '#f97316'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '画布', shot: 'overview' },
      { key: '组件', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-fileshare': {
    name: 'File Share',
    colors: ['#3b82f6', '#8b5cf6'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '文件', shot: 'overview' },
      { key: '分享', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-fishing': {
    name: 'Deep Sea Fishing',
    colors: ['#6366f1', '#22d3ee'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '渔场', shot: 'overview' },
      { key: '鱼篓', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-gomoku': {
    name: 'Gomoku',
    colors: ['#8b5cf6', '#6366f1'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '棋盘', shot: 'overview' },
      { key: '对局', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-github': {
    name: 'GitHub',
    colors: ['#14b8a6', '#0f766e'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '热门仓库', shot: 'overview' },
      { key: '代码', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-http': {
    name: 'HttpWorkbench',
    colors: ['#f43f5e', '#be123c'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '请求集合', shot: 'overview' },
      { key: '环境变量', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-idescriptor': {
    name: 'iDescriptor',
    colors: ['#eab308', '#f97316'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '设备', shot: 'overview' },
      { key: '硬件', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-idphoto': {
    name: 'ID Photo',
    colors: ['#3b82f6', '#8b5cf6'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '证件照', shot: 'overview' },
      { key: '换底色', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-image-tools': {
    name: 'Image Tools',
    colors: ['#06b6d4', '#0ea5e9'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '图片', shot: 'overview' },
      { key: '批处理', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-imagehost': {
    name: 'ImageHost',
    colors: ['#6366f1', '#22d3ee'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '上传', shot: 'overview' },
      { key: '图床配置', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-jimao': {
    name: 'Jimao Port',
    colors: ['#0ea5e9', '#2563eb'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '港区', shot: 'overview' },
      { key: '任务', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-kakatie': {
    name: 'Kaka Sticker',
    colors: ['#8b5cf6', '#6366f1'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '取景器', shot: 'overview' },
      { key: '相框', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-live': {
    name: 'Body Care',
    colors: ['#f43f5e', '#be123c'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '今日计划', shot: 'overview' },
      { key: '提醒', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-lingchat': {
    name: 'LingChat Companion',
    colors: ['#eab308', '#f97316'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '陪伴', shot: 'overview' },
      { key: '对话', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-linuxdo': {
    name: 'LINUXDO',
    colors: ['#3b82f6', '#8b5cf6'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '最新', shot: 'overview' },
      { key: '分类', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-localsend': {
    name: 'LocalSend · 局域网互传',
    colors: ['#06b6d4', '#0ea5e9'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '附近设备', shot: 'overview' },
      { key: '发送', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-mac-helper': {
    name: 'Mac 助手',
    colors: ['#6366f1', '#22d3ee'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '概览', shot: 'overview' },
      { key: '滚轮', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-markdown': {
    name: 'SeagrassMarkdown',
    colors: ['#f97316', '#db2777'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '文档树', shot: 'overview' },
      { key: 'README.md', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-microvm': {
    name: 'MicroVM',
    colors: ['#0ea5e9', '#2563eb'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '虚拟机', shot: 'overview' },
      { key: '存储卷', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-nav': {
    name: 'SardineNav',
    colors: ['#14b8a6', '#0f766e'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '全部书签', shot: 'overview' },
      { key: '开发文档', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-ngork': {
    name: 'Ngork',
    colors: ['#f43f5e', '#be123c'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '隧道列表', shot: 'overview' },
      { key: '域名映射', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-notes': {
    name: 'Notes',
    colors: ['#eab308', '#f97316'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      // overview=单张便签编辑（正文+待办），active=便签列表（全部便笺）。按截图内容对齐配图。
      { key: '全部便笺', shot: 'active' },
      { key: '文字', shot: 'overview' },
      { key: 'try' },
    ],
  },
  'otools-ollama': {
    name: 'Ollama',
    colors: ['#3b82f6', '#8b5cf6'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '本地模型', shot: 'overview' },
      { key: '对话记录', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-os-helper': {
    name: 'OS Helper',
    colors: ['#06b6d4', '#0ea5e9'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '垃圾清理', shot: 'overview' },
      { key: '启动项', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-pakcap': {
    name: 'Pakcap',
    colors: ['#6366f1', '#22d3ee'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '会话列表', shot: 'overview' },
      { key: 'HTTPS 证书', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-period': {
    name: 'Luna Period',
    colors: ['#0ea5e9', '#2563eb'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '周期', shot: 'overview' },
      { key: '日历', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-photocraft': {
    name: 'PhotoCraft',
    colors: ['#8b5cf6', '#6366f1'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '图层', shot: 'overview' },
      { key: '滤镜', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-pic-collage': {
    name: '蓝鲸拼图',
    colors: ['#14b8a6', '#0f766e'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'adjust', label: 'adjust' },
      { key: 'appearance', label: 'appearance' },
      { key: 'editor', label: 'editor' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '模板', shot: 'adjust' },
      { key: '素材', shot: 'appearance' },
      { key: 'try' },
    ],
  },
  'otools-portkill': {
    name: 'PortKill',
    colors: ['#f43f5e', '#be123c'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '监听端口', shot: 'overview' },
      { key: '常用端口', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-princess': {
    name: 'Princess Dress Up',
    colors: ['#eab308', '#f97316'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '衣橱', shot: 'overview' },
      { key: '搭配', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-puter-video': {
    name: 'Video Studio',
    colors: ['#14b8a6', '#0f766e'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '素材', shot: 'overview' },
      { key: '时间线', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-rates': {
    name: 'Ripple Rates',
    colors: ['#f43f5e', '#be123c'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '汇率', shot: 'overview' },
      { key: '换算', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-recording': {
    name: 'Recording Studio',
    colors: ['#eab308', '#f97316'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '区域录制', shot: 'overview' },
      { key: '屏幕', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-regex': {
    name: 'RegexLab',
    colors: ['#3b82f6', '#8b5cf6'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'presets', label: 'presets' },
      { key: 'replace', label: 'replace' },
      { key: 'batch', label: 'batch' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '测试', shot: 'overview' },
      { key: '表达式', shot: 'active' },
      { key: 'presets', shot: 'presets' },
      { key: 'replace', shot: 'replace' },
      { key: 'batch', shot: 'batch' },
    ],
    shotLangs: ['zh-CN', 'en-US'],
  },
  'otools-releasehub': {
    name: 'ReleaseHub',
    colors: ['#06b6d4', '#0ea5e9'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '仓库', shot: 'overview' },
      { key: '版本', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-rscode': {
    name: 'RSCode Editor',
    colors: ['#6366f1', '#22d3ee'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '文件树', shot: 'overview' },
      { key: '编辑器', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-remotecrl': {
    name: 'RemoteCtrl',
    colors: ['#f97316', '#db2777'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '连接', shot: 'overview' },
      { key: '受控端', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-reqwall': {
    name: '需求墙',
    colors: ['#0ea5e9', '#2563eb'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '全部需求', shot: 'overview' },
      { key: '功能', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-resume-helper': {
    name: '简历助手',
    colors: ['#8b5cf6', '#6366f1'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '个人信息', shot: 'overview' },
      { key: '求职意向', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-screendraw': {
    name: 'Screen Draw',
    colors: ['#f43f5e', '#be123c'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '画笔', shot: 'overview' },
      { key: '形状', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-seal-play': {
    name: '电子印章',
    colors: ['#eab308', '#f97316'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '公司章', shot: 'overview' },
      { key: '合同章', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-snake': {
    name: 'Snake',
    colors: ['#06b6d4', '#0ea5e9'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '游戏', shot: 'overview' },
      { key: '体感', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-soundcraft': {
    name: 'SoundCraft',
    colors: ['#6366f1', '#22d3ee'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '工程', shot: 'overview' },
      { key: '多轨', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-spacelens': {
    name: 'SpaceLens',
    colors: ['#f97316', '#db2777'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '总览', shot: 'overview' },
      { key: '树图', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-sslgo': {
    name: 'SSLGo',
    colors: ['#0ea5e9', '#2563eb'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '证书列表', shot: 'overview' },
      { key: 'ACME 账户', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-starfish': {
    name: 'Starfish',
    colors: ['#8b5cf6', '#6366f1'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: 'JSON', shot: 'overview' },
      { key: 'Base64', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-stock': {
    name: 'Stock Desk',
    colors: ['#14b8a6', '#0f766e'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '自选', shot: 'overview' },
      { key: '行情', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-tangshi': {
    name: 'Poem Scroll',
    colors: ['#f43f5e', '#be123c'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '诗库', shot: 'overview' },
      { key: '随机', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-toonflow': {
    name: 'Toonflow',
    colors: ['#3b82f6', '#8b5cf6'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '项目', shot: 'overview' },
      { key: '剧本', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-tts': {
    name: 'BelugaTTS',
    colors: ['#06b6d4', '#0ea5e9'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '文本转语音', shot: 'overview' },
      { key: '音色库', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-uniplayer': {
    name: 'UniPlayer',
    colors: ['#6366f1', '#22d3ee'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '媒体库', shot: 'overview' },
      { key: '播放列表', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-v2ex': {
    name: 'V2EX',
    colors: ['#f97316', '#db2777'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '节点', shot: 'overview' },
      { key: '主题', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-vm': {
    name: 'VM',
    colors: ['#8b5cf6', '#6366f1'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '虚拟机', shot: 'overview' },
      { key: '快照', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-weiqi': {
    name: 'Weiqi',
    colors: ['#14b8a6', '#0f766e'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '棋盘', shot: 'overview' },
      { key: '对局', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-xiangqi': {
    name: 'Xiangqi',
    colors: ['#f43f5e', '#be123c'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '棋盘', shot: 'overview' },
      { key: '对局', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-yoyomusic': {
    name: 'YoYoMusic',
    colors: ['#eab308', '#f97316'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '音乐库', shot: 'overview' },
      { key: '歌词', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-ziplark': {
    name: 'Ziplark Archiver',
    colors: ['#3b82f6', '#8b5cf6'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '归档', shot: 'overview' },
      { key: '文件列表', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-zitext': {
    name: 'ZITEXT Editor',
    colors: ['#06b6d4', '#0ea5e9'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '文件', shot: 'overview' },
      { key: '编辑器', shot: 'active' },
      { key: 'try' },
    ],
  },
  'otools-wish-book': {
    name: 'Wish Book',
    colors: ['#6366f1', '#22d3ee'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '我的心愿', shot: 'overview' },
      { key: '奖励规则', shot: 'active' },
      { key: 'try' },
    ],
  },
  'photopea-editor': {
    name: 'Photopea',
    colors: ['#f97316', '#db2777'],
    releases: '',
    standalone: false,
    screenshots: [
      { key: 'overview', label: 'overview' },
      { key: 'active', label: 'active' },
    ],
    highlights: ['', '', ''],
    features: [
      { key: '文件', shot: 'overview' },
      { key: '图层', shot: 'active' },
      { key: 'try' },
    ],
  },
};

export const pluginLandingKeys = Object.keys(pluginLandingMeta) as PluginLandingKey[];
