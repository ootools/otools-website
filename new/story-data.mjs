export const heroScenes = Object.freeze([
  Object.freeze({
    id: 'search',
    eyebrow: '01 / FIND IT',
    label: '搜索一个工具',
    title: 'Panel，把所有能力放在手边',
    description: '按下快捷键，输入 Git、数据库或安卓，Panel 会把插件、文件与动作汇到同一个入口。',
    query: 'git',
    activePlugin: 'home',
  }),
  Object.freeze({
    id: 'open-git',
    eyebrow: '02 / OPEN IT',
    label: '在 Panel 中打开',
    title: '不离开当前工作，直接进入 Git',
    description: '结果卡片保留真实的 Panel 操作语义：打开后留在当前工作面，并在任务堆叠中继续切换。',
    query: 'git',
    activePlugin: 'git',
  }),
  Object.freeze({
    id: 'switch-plugin',
    eyebrow: '03 / SWITCH',
    label: '切换已打开插件',
    title: '插件之间，像窗口一样切换',
    description: 'Panel 顶部的已打开插件切换器，让 Git、DBM 与更多工具保持在同一个工作面。',
    query: '',
    activePlugin: 'dbm',
  }),
  Object.freeze({
    id: 'stacked-tasks',
    eyebrow: '04 / STACK',
    label: '堆叠切换多任务',
    title: '多个任务，留在同一个 Panel 里',
    description: '打开多个插件后，它们会在 Panel 顶部形成任务堆叠。切换、关闭和回到首页都在同一个工作区完成。',
    query: '',
    activePlugin: 'dbm',
  }),
]);

export const pluginScenes = Object.freeze([
  Object.freeze({
    id: 'market',
    eyebrow: 'PLUGIN 01',
    label: '插件市场',
    logo: '/otools-logo-white.svg',
    title: '需要什么，就把什么装进工作台',
    description: '在市场中发现、更新和管理工具；安装后，它们会和内置插件一样出现在 Panel 的任务堆叠中。',
    accent: '#f3a86e',
    image: '',
    imageAlt: '',
    capabilities: ['发现新工具', '管理已安装', '一键更新'],
  }),
  Object.freeze({
    id: 'git',
    eyebrow: 'PLUGIN 02',
    label: 'Git',
    logo: '/plugin-logos/otools-git.svg',
    title: '仓库状态，一眼就能读懂',
    description: '分支、变更、提交与远端集中在轻量工作区里，适合快速确认状态，再回到你的主任务。',
    accent: '#6ee7b7',
    image: '/plugins/otools-git/workspace-zh-CN-dark.webp',
    imageAlt: 'OTools Git 仓库工作区的真实界面截图',
    capabilities: ['仓库总览', '变更与 Diff', '提交历史'],
  }),
  Object.freeze({
    id: 'dbm',
    eyebrow: 'PLUGIN 03',
    label: 'DBM',
    logo: '/plugin-logos/otools-dbm.svg',
    title: '数据库连接，也可以很轻',
    description: 'MySQL、PostgreSQL、SQLite、Redis 等连接入口放在同一处，查询与结构浏览随时切换。',
    accent: '#8db8ff',
    image: '/plugins/otools-dbm/tables-zh-CN-dark.webp',
    imageAlt: 'OTools DBM 数据表浏览的真实界面截图',
    capabilities: ['多数据源', 'SQL 查询', '表结构浏览'],
  }),
  Object.freeze({
    id: 'android-mirror',
    eyebrow: 'PLUGIN 04',
    label: '安卓镜像',
    logo: '/plugin-logos/otools-scrcpy.svg',
    title: '设备就在桌面上',
    description: '连接 Android 设备、镜像屏幕、浏览文件；所有操作都保持在 OTools 的多任务界面里。',
    accent: '#9c8cff',
    image: '/plugins/otools-scrcpy/mirror-zh-CN-dark.webp',
    imageAlt: 'OTools 安卓镜像真实界面截图',
    capabilities: ['设备管理', '屏幕镜像', '文件浏览'],
  }),
]);

export const pluginRail = Object.freeze([
  Object.freeze({ label: 'FilmCraft', short: 'FC', color: '#fb7185' }),
  Object.freeze({ label: 'PDFCraft', short: 'PDF', color: '#f59e0b' }),
  Object.freeze({ label: '剪贴板', short: 'CL', color: '#38bdf8' }),
  Object.freeze({ label: '终端', short: '>_', color: '#a3e635' }),
  Object.freeze({ label: 'V2EX', short: 'VX', color: '#f97316' }),
]);

export const morePlugins = Object.freeze([
  Object.freeze({ label: 'PDFCraft', description: '阅读、标注与转换', logo: '/plugin-logos/otools-pdfcraft.svg', image: '/plugins/otools-pdfcraft/view-zh-CN-dark.webp' }),
  Object.freeze({ label: 'FilmCraft', description: '从分镜到视频创作', logo: '/plugin-logos/otools-filmcraft.svg', image: '/plugins/otools-filmcraft/demo-zh-CN-dark.webp' }),
  Object.freeze({ label: 'Term', description: '终端与远程连接', logo: '/plugin-logos/otools-term.svg', image: '/plugins/otools-term/connected-zh-CN-dark.webp' }),
  Object.freeze({ label: 'Video Studio', description: '剪辑、字幕与转码', logo: '/plugin-logos/otools-video.svg', image: '/plugins/otools-video/editor-zh-CN-dark.webp' }),
]);

export function wrapSceneIndex(index, length) {
  if (!Number.isFinite(length) || length <= 0) return 0;
  const numeric = Number.isFinite(index) ? Math.trunc(index) : 0;
  return ((numeric % length) + length) % length;
}
