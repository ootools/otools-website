import { pluginCatalog } from './plugin-catalog.mjs';

const demoPlugins = {
  'otools-git': { id: 'git', keys: ['章鱼', '代码', '仓库'] },
  'otools-dbm': { id: 'dbm', keys: ['db', '数据库', '鲨鱼'] },
  'otools-scrcpy': { id: 'android-mirror', keys: ['android', 'adb', '安卓', '投屏', '镜像'] },
  'otools-term': { id: 'term' },
  'otools-pdfcraft': { id: 'pdf' },
  'otools-filmcraft': { id: 'film' },
};
const market = Object.freeze({
  id: 'market', packid: 'market', label: '插件市场', short: '插件市场',
  logo: '/otools-logo-white.svg', keys: ['store', '商店'],
});
const hostTools = Object.freeze([
  { id: 'otools-config', packid: 'otools-config', label: '设置', short: '设置', logo: '/otools-logo-white.svg', keys: ['偏好设置', '配置'] },
  { id: 'otools-dev', packid: 'otools-dev', label: '开发者工具', short: '开发者工具', logo: '/otools-logo-white.svg', keys: ['开发', 'Manifest', '调试'] },
  { id: 'otools-remote', packid: 'otools-remote', label: 'Remote', short: 'Remote', logo: '/otools-logo-white.svg', keys: ['远程桌面', 'RDP'] },
]);
const appList = Object.freeze([market, ...hostTools, ...pluginCatalog.map((plugin) => {
  const { id = plugin.packid, keys = [] } = demoPlugins[plugin.packid] ?? {};
  return Object.freeze({ ...plugin, id, keys: [...(plugin.keys ?? []), ...keys] });
})]);

export const apps = Object.freeze(Object.fromEntries(appList.map((app) => [app.id, app])));
export const recentPlugins = Object.freeze(['git', 'dbm', 'android-mirror'].map((id) => apps[id]));

const normalize = (value) => value.trim().toLowerCase().replace(/\s+/g, ' ');
const searchIndex = appList.map((app) => ({
  app,
  terms: [app.label, app.short, app.packid, app.id, ...app.keys].map(normalize),
}));

export function findPlugins(query) {
  const key = normalize(query);
  if (!key) return appList;
  const words = key.split(' ');
  return searchIndex.flatMap(({ app, terms }) => {
    if (terms.includes(key)) return [{ app, rank: 0 }];
    if (!words.every((word) => terms.some((term) => term.includes(word)))) return [];
    return [{ app, rank: terms.some((term) => term.startsWith(key)) ? 1 : 2 }];
  }).sort((a, b) => a.rank - b.rank).map(({ app }) => app);
}

export const createPanelState = () => ({
  query: '', panelVisible: true,
  panelId: null, panelIds: [], menu: false,
});

const add = (ids, id) => ids.includes(id) ? ids : [...ids, id];
const home = { query: '', panelId: null, panelVisible: true, menu: false };

export function changePanel(state, { type, id, value }) {
  switch (type) {
    case 'query': return { ...state, query: value, panelId: null, menu: false };
    case 'home': return { ...state, ...home };
    case 'toggle': return state.panelVisible
      ? { ...state, panelVisible: false, menu: false }
      : { ...state, panelVisible: true };
    case 'menu': return { ...state, menu: !state.menu };
    case 'dismiss-menu': return { ...state, menu: false };
    case 'launch':
      if (!Object.hasOwn(apps, id)) return state;
      return { ...state, ...home, panelId: id, panelIds: add(state.panelIds, id) };
    case 'choose-panel': return state.panelIds.includes(id) ? { ...state, ...home, panelId: id } : state;
    case 'close-panel': {
      const closingId = id ?? state.panelId;
      const panelIds = state.panelIds.filter((item) => item !== closingId);
      return { ...state, ...home, panelIds, panelId: panelIds.at(-1) ?? null };
    }
    default: return state;
  }
}

export const updateMarketStep = (_current, requested) => Math.min(2, Math.max(0, requested));

const steps = [
  // [章, 本帧停留, 指针位置, 操作]
  [0, 780, 'dock', { type: 'toggle' }],
  [0, 2850, null, { type: 'toggle' }],
  [0, 170, 'search', { type: 'query', value: 'g' }],
  [0, 170, 'search', { type: 'query', value: 'gi' }],
  [0, 1850, 'launch-git', { type: 'query', value: 'git' }],
  [1, 2700, null, { type: 'launch', id: 'git' }],
  [2, 750, 'stack-dbm'],
  [2, 620, 'panel-home', { type: 'home' }],
  [2, 770, 'search', { type: 'query', value: 'db' }],
  [2, 1150, 'launch-dbm', { type: 'launch', id: 'dbm' }],
  [2, 1650, 'stack-dbm', { type: 'choose-panel', id: 'git' }],
  [3, 820, 'panel-home', { type: 'home' }],
  [3, 770, 'search', { type: 'query', value: 'concat' }],
  [3, 1450, 'launch-concat', { type: 'launch', id: 'otools-concat' }],
  [3, 1800, 'stack-concat', { type: 'choose-panel', id: 'otools-concat' }],
  [3, 1800, 'concat-play'],
];

let snapshot = createPanelState();
export const demoFrames = steps.map(([chapter, dwell, target, action]) => {
  if (action) snapshot = changePanel(snapshot, action);
  return { chapter, dwell, target, state: snapshot };
});
export const chapterFrames = [4, 5, 10, 14];
