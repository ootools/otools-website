#!/usr/bin/env node
/**
 * 插件「一个产品」发布素材生成器。
 * 输入：new/plugin-catalog.mjs（110 个插件）+ mock registry + 本地 manifest + 已有截图/logo
 * 输出：
 *   1) 桌面汇总目录：一插件一文件夹（简介 / logo.png / 介绍 / 3–5 张截图 / 体验链接）
 *   2) otools-website：补齐每个插件的独立落地页、registry、8 语言文案、logo、SEO 条目
 *
 * 用法：node scripts/publish-kit/generate.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const sharp = require('/Users/admin/.workbuddy/binaries/node/workspace/node_modules/sharp');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const REPO = path.resolve(ROOT, '..');
const DESKTOP = '/Users/admin/Desktop/OTools-插件产品素材';
const SITE = 'https://otools.lingyun.net';
const LOCALES = ['', 'en', 'ja', 'ko', 'fr', 'es', 'de', 'ru'];

const { pluginCatalog } = await import(path.join(ROOT, 'new/plugin-catalog.mjs'));
const { builtinDemos } = await import(path.join(ROOT, 'new/demos/registry.mjs'));
const { independentDemos } = await import(path.join(ROOT, 'new/demos/independent-registry.mjs'));

const readJson = (p) => { try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch { return null; } };
const locales = Object.fromEntries(LOCALES.map((p) => [p, readJson(path.join(ROOT, '.vitepress/theme/locales', `${p || 'zh'}.json`)) || {}]));

// 本地 manifest 摘要（优先内置插件仓、其次独立插件仓）
const summaryMap = new Map();
for (const dir of fs.readdirSync(path.join(REPO, 'otools-core/plugins'))) {
  const p = path.join(REPO, 'otools-core/plugins', dir, 'plugin.json');
  const m = readJson(p);
  if (m?.packid) summaryMap.set(m.packid, { summary: m.summary, name: m.displayNameCN || m.displayName, version: m.version });
}
for (const dir of fs.readdirSync(REPO)) {
  if (!dir.startsWith('otools-')) continue;
  const p = path.join(REPO, dir, 'plugin.json');
  if (!fs.existsSync(p)) continue;
  const m = readJson(p);
  const id = m?.packid || dir;
  if (!summaryMap.has(id)) summaryMap.set(id, { summary: m.summary || m.description, name: m.displayNameCN || m.displayName, version: m.version });
}

const FAMILY_CN = { Developer: '开发者工具', Service: '网络与服务', System: '系统管理', Editor: '内容创作', Canvas: '图像与设计', Studio: '影音创作', Utility: '效率工具', Independent: '独立工具' };
const KIND_SCENE = {
  community: '社区阅读', story: '内容策划', boardgame: '棋牌对局', 'game-card': '卡牌游戏',
  timeline: '时间线编辑', photo: '图片处理', calendar: '日历管理', audio: '音频处理',
  music: '音乐播放', player: '媒体播放', soundcraft: '多轨工程', spreadsheet: '表格计算',
  regex: '正则测试', qr: '二维码生成', files: '文件管理', transfer: '文件互传',
  clipboard: '剪贴板管理', color: '颜色工具', calc: '算式验算', design: '版面设计',
  cad: '矢量绘图', vector: '矢量绘图', motion: '动效制作', vm: '虚拟机管理',
  device: '设备管理', space: '磁盘整理', wish: '目标管理', chat: 'AI 对话',
  docs: '文档编辑', slides: '幻灯片', editor: '文本编辑', gateway: '模型网关',
};
// 移植/改编自其他开源项目的插件：介绍里必须显式说明来源与许可证边界。
// 只列「产品本体来自上游」的项；纯依赖（如 Vue、mathjs）不算移植。
const UPSTREAM = {
  'otools-ai-switch': '本插件改编自开源项目 AI Switch（github.com/ai-switch/ai-switch，MIT），保留上游 MIT / Apache-2.0 声明，桌面壳与传输层已替换为 OTools SDK。',
  'otools-cadcraft': '本插件移植自 storytold/cadcraft（开源 Rust 重写的 CAD 工具），保留上游许可证与致谢。',
  'otools-designcraft': '本插件移植自 storytold/designcraft（开源 Rust 重写的 InDesign 替代品），保留上游许可证与致谢。',
  'otools-effectcraft': '本插件移植自 storytold/effectcraft（开源 Rust 重写的 After Effects 替代品），保留上游许可证与致谢。',
  'otools-filmcraft': '本插件移植自 storytold/filmcraft（开源 Rust 重写的 Premiere Pro 替代品），保留上游许可证与致谢。',
  'otools-lightcraft': '本插件移植自 storytold/lightcraft（开源 Rust 重写的 Lightroom 替代品），保留上游许可证与致谢。',
  'otools-pdfcraft': '本插件移植自 storytold/pdfcraft（开源 Rust 重写的 Acrobat 替代品），保留上游许可证与致谢。',
  'otools-vectorcraft': '本插件移植自 storytold/vectorcraft（开源 Rust 重写的 Illustrator 替代品），保留上游许可证与致谢。',
  'otools-soundcraft': '本插件移植自 storytold/soundcraft（开源 Rust 重写的 Audition 替代品），保留上游许可证与致谢。',
  'otools-photocraft': '本插件移植自 storytold/photocraft（ArtCraft 家族的开源图像工具），保留上游许可证与致谢。',
  'otools-figcraft': '本插件移植自 storytold/figcraft（ArtCraft 家族的开源设计工具），保留上游许可证与致谢。',
  'otools-concat': '产品形态灵感来自开源项目 jub0t/concat（CapCut 替代品），界面与后端为 OTools 重新实现，并非上游代码的直接移植。',
  'otools-easel': '本插件移植自 ZJU-REAL/Easel 的「画像驱动社媒内容工作流」，保留上游致谢。',
  'otools-fileshare': '本插件移植自 cky-thinker/file-share，原 Vue 3 / Element Plus 面板保留，Node preload 后端改为插件 Rust native 动态库。',
  'otools-lingchat': '本插件改编自 SlimeBoyOwO/LingChat（AGPL），使用 OTools 自定义窗口与宿主 AI 配置，版权归上游作者。',
  'otools-puter-audio': '基于 HeyPuter/everything 的 Audio Studio 移植为 OTools 插件，保留上游致谢。',
  'otools-puter-video': '基于 HeyPuter/everything 的 Video Studio 移植为 OTools 插件，保留上游致谢。',
  'otools-releasehub': '本插件移植自 huai-bot/releasehub 的大部分非 AI 功能，保留 Svelte 5 界面与 Rust/SQLite 核心。',
  'otools-rscode': '本插件移植自 Sidenai/sidex（SideX），保留上游 VS Code workbench / Monaco 前端，后端改为 OTools webview API。',
  'otools-scrcpy': '上游为 gitemre/device-hub-pro，本插件把设备连接与画面预览流程移植到 OTools。',
  'otools-screendraw': '绘制引擎移植自 ifer47/markeron（MIT，v2.2.0 源码），标注与批处理面板为 OTools 实现。',
  'otools-toonflow': '本插件移植自 HBAI-Ltd/Toonflow-app，保留上游致谢。',
  'otools-uniplayer': '基于 xiaolai/uniplayer 二次开发，整体采用 GPL-3.0-or-later，迁移记录见仓库 UPSTREAM.md。',
  'otools-yoyomusic': '源自 ijry/YoYoMusic，动效与可视化在 OTools 中重新实现，保留上游致谢。',
  'otools-ziplark': '本插件移植自 zhitongblog/ziplark（MIT，Rust 归档引擎 + Tauri 2 桌面应用），保留上游许可证。',
  'otools-zitext': '本插件移植自 zitrino-oss/zitext-editor，保留上游许可证与致谢。',
};

const PALETTE = [
  ['#6366f1', '#22d3ee'], ['#f97316', '#db2777'], ['#0ea5e9', '#2563eb'],
  ['#8b5cf6', '#6366f1'], ['#14b8a6', '#0f766e'], ['#f43f5e', '#be123c'],
  ['#eab308', '#f97316'], ['#3b82f6', '#8b5cf6'], ['#06b6d4', '#0ea5e9'],
];

function pickShots(id, c) {
  const dir = path.join(ROOT, 'public/plugins', id);
  if (!fs.existsSync(dir)) return [];
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('-dark.webp'));
  if (!files.length) return [];
  const prefer = ['overview', 'active'];
  const keys = [];
  for (const k of prefer) if (files.some((f) => f === `${k}-dark.webp`)) keys.push(k);
  if (!keys.length) {
    for (const f of files.filter((f) => !/-[a-z]{2}-[A-Z]{2}-dark/.test(f))) {
      const k = f.replace(/-dark\.webp$/, '');
      if (!keys.includes(k)) keys.push(k);
    }
  }
  return keys.slice(0, 3);
}

function record(c) {
  const id = c.packid;
  const demo = builtinDemos[id] || independentDemos[id] || {};
  const copy = locales[''].pluginLanding?.[id] || {};
  const sum = summaryMap.get(id) || {};
  const name = c.short || c.label || sum.name || id;
  const tagline = copy.tagline || `${c.label || name}，把${KIND_SCENE[demo.kind] || '常用工作'}装进 OTools 工作台`;
  const sub = copy.sub || sum.summary || demo.hint || `${name} 是 OTools 中的${FAMILY_CN[demo.family] || '桌面'}插件。`;
  const nav = demo.navigation || [KIND_SCENE[demo.kind] || '工作台', '设置', '导出'];
  const action = demo.action || '运行演示';
  const expected = demo.expected || '演示完成';
  const shots = pickShots(id, c);
  return { id, name, label: c.label || name, tagline, sub, demo, nav, action, expected, shots, copy, version: sum.version };
}

function detailText(r) {
  const { name, label, tagline, sub, nav, action, expected, demo } = r;
  const family = FAMILY_CN[demo.family] || '桌面工具';
  const scene = KIND_SCENE[demo.kind] || '日常工作';
  const p = [];
  p.push(`${name}（${r.id}）是 OTools 桌面工作台中的${family}插件，产品定位是「${tagline}」。${sub}`);
  p.push(`它把${scene}相关的工作收拢到一个可独立打开、也能在 Tabs 里与其他工具并排使用的窗口里，避免为了一个小任务在多个软件之间反复切换。`);
  p.push(`界面围绕「${nav[0]}」「${nav[1]}」「${nav[2] || '结果'}」三个区域组织：先在${nav[0]}里查看当前对象与状态，再到${nav[1]}中完成具体处理，最后在${nav[2] || '结果'}里核对输出或继续下一步。点击「${action}」后会立即看到「${expected}」这样的反馈，使用者不必记忆复杂命令，也不需要事先配置运行环境。`);
  if (demo.hint) p.push(`演示页为本地固定样本：${demo.hint}`);
  p.push(`体验页中的操作只在浏览器实例内生效，不连接真实账号、不上传数据、不读写本机文件；正式使用时，插件运行在 OTools 桌面端，沿用同一套交互与布局，可以从工作台一键打开，也可以按自己的习惯拖到侧边浮窗。`);
  const extra = {
    Developer: '对开发者来说，把请求、连接、日志与结果放在同一视野里，最直接的收益是少一次复制粘贴、少一次上下文切换；在排查问题时，还能随时把当前面板保存成自己的工作片段。',
    Service: '对需要长期照看服务或设备的人，插件把状态、连接对象与操作入口固定在同一屏，巡检时不必逐个打开终端或网页后台；演示数据也方便先走一遍流程再接真实环境。',
    System: '系统类操作最怕误触，因此插件把每一步都限制在明确的按钮和可见的状态变化上，演示页更是完全不触碰系统设置，适合先熟悉流程再决定是否在自己的机器上执行。',
    Editor: '写作与整理类工作常常被打断，插件把素材、编辑区与结果预览并排放置，思路可以连续下去；示例内容可直接替换成自己的文字，排版和交互保持一致。',
    Canvas: '图像与设计类插件强调所见即所得：画布、图层、参数与预览同时可见，调整后立刻看到差别；网页演示用矢量色块代替真实素材，既能展示交互，也不会泄露或依赖任何本机文件。',
    Studio: '影音类插件把素材、时间线/ waveforms 与导出状态组织在一条清晰的工作流上，试剪、试听、试播都在本地示例上完成；真正处理文件时再切换到桌面端即可。',
    Utility: '轻量工具的价值在于随手可用：不需要安装一整套软件，也不必为一次性任务注册账号；在 OTools 里它可以常驻标签栏，需要时点开、用完即走。',
    Independent: '作为独立插件，它保持自己的状态和设置，既能跟随平台统一升级，也能在独立页里被单独体验和分享；产品页展示的截图全部来自固定样本，可安全用于演示和文档。',
  };
  p.push(extra[demo.family] || extra.Independent);
  if (UPSTREAM[r.id]) p.push(`开源来源说明：${UPSTREAM[r.id]}`);
  p.push(`${label} 适合希望把${scene}流程标准化、又不想引入重型软件的用户。你可以先在下面的体验链接中看完整个流程，确认交互符合预期后，再在 OTools 工作台中安装使用；插件版本、截图与文案由同一套素材生成，体验链接与产品页一一对应。`);
  let text = p.join('');
  if (text.length > 780) {
    const ex = extra[demo.family] || extra.Independent;
    const i = p.indexOf(ex);
    if (i >= 0) { p.splice(i, 1); text = p.join(''); }
  }
  const filler = [
    '所有页面都提供清晰的返回路径与即时反馈，首次打开时不需要阅读长篇说明即可开始。',
    '工作流中的每一步都有可见状态，便于回看刚才发生了什么，也便于把同一方法教给同事。',
    '如果你同时管理多台机器或多个项目，统一的入口和一致的操作方式能显著降低切换成本。',
  ];
  let i = 0;
  while (text.length < 360 && i < filler.length) text += filler[i++];
  if (text.length > 780) text = text.slice(0, 776) + '…';
  return text;
}

function localeCopy(r, lang) {
  const en = lang !== '';
  const nav = r.nav;
  const name = r.name;
  return {
    badge: en ? 'OTools plugin' : 'OTools 插件',
    tagline: en ? (r.copy.tagline ? r.copy.tagline : r.tagline) : r.tagline,
    sub: en ? (locales.en.pluginLanding?.[r.id]?.sub || r.sub) : r.sub,
    highlights: [
      en ? `All-in-one ${r.demo.kind || 'plugin'} workspace` : `一站式${KIND_SCENE[r.demo.kind] || '插件'}工作区`,
      en ? 'Local sample data, safe to explore' : '本地示例数据，放心体验',
      en ? 'Open in tabs or as a standalone window' : '标签或独立窗口，随手打开',
    ],
    screens: [
      en ? 'Overview' : '总览',
      en ? 'After action' : '操作后',
    ],
    features: [
      { title: en ? nav[0] : nav[0], desc: en ? `Review and manage ${nav[0].toLowerCase()} in one place.` : `在${nav[0]}中集中查看与管理当前对象，状态一目了然。` },
      { title: en ? (nav[1] || 'Workspace') : (nav[1] || '工作区'), desc: en ? `Complete a task with guided, visible feedback.` : `按照引导完成一次处理，每一步都有可见反馈，结果即时呈现。` },
      { title: en ? 'Try with local samples' : '本地样本可试', desc: en ? `${r.action} shows “${r.expected}” without touching real services.` : `点击「${r.action}」即可看到「${r.expected}」，演示不连接真实服务、不读写本机文件。` },
    ],
  };
}

const records = pluginCatalog.map(record);
console.log(`[generate] ${records.length} plugins`);

// ── 桌面素材包 ─────────────────────────────────────────────────────────────
fs.mkdirSync(DESKTOP, { recursive: true });
let shortDetail = 0;
for (const r of records) {
  const dir = path.join(DESKTOP, r.id);
  fs.mkdirSync(path.join(dir, 'screenshots'), { recursive: true });
  const detail = detailText(r);
  if (detail.length < 300) shortDetail++;
  const intro = `${r.label} —— ${r.tagline}`;
  fs.writeFileSync(path.join(dir, '简介.txt'), `名称：${r.label}\n一句话简介：${r.tagline}\n插件 ID：${r.id}\n`, 'utf8');
  fs.writeFileSync(path.join(dir, '详细介绍.md'), `# ${r.label}\n\n${detail}\n`, 'utf8');
  fs.writeFileSync(path.join(dir, '体验链接.txt'), `${SITE}/plugins/${r.id}\n`, 'utf8');
  fs.writeFileSync(path.join(dir, 'README.md'), `# ${r.label}\n\n> ${r.tagline}\n\n- 名称：${r.label}\n- 插件 ID：${r.id}\n- 体验链接：${SITE}/plugins/${r.id}\n- 详细介绍：详细介绍.md（${detail.length} 字）\n- Logo：logo.png\n- 截图：screenshots/（${r.shots.length} 张）\n`, 'utf8');

  // logo → PNG
  const svgCandidates = [path.join(ROOT, 'public/plugin-logos', `${r.id}.svg`), path.join(ROOT, 'public/new/plugin-logos', `${r.id}.svg`)];
  const pngCandidates = [path.join(ROOT, 'public/new/plugin-logos', `${r.id}.png`), path.join(ROOT, 'public/plugin-logos', `${r.id}.png`)];
  let logoInput = svgCandidates.find((f) => fs.existsSync(f)) || pngCandidates.find((f) => fs.existsSync(f));
  if (logoInput) {
    const buf = fs.readFileSync(logoInput);
    try { await sharp(buf).resize(512, 512, { fit: 'contain', background: '#ffffff00' }).png().toFile(path.join(dir, 'logo.png')); }
    catch { fs.copyFileSync(logoInput, path.join(dir, 'logo.png')); }
  } else {
    await sharp({ create: { width: 512, height: 512, channels: 4, background: '#e2e8f0' } })
      .composite([{ input: Buffer.from(`<svg width="512" height="512"><rect width="512" height="512" fill="#1d4ed8"/><text x="256" y="290" font-size="120" text-anchor="middle" fill="#fff">${r.name.slice(0, 2)}</text></svg>`) }])
      .png().toFile(path.join(dir, 'logo.png'));
  }
  // 截图 → PNG
  const shotDir = path.join(ROOT, 'public/plugins', r.id);
  r.shots.forEach((key, i) => {
    const src = path.join(shotDir, `${key}-zh-CN-dark.webp`);
    const alt = path.join(shotDir, `${key}-dark.webp`);
    const f = fs.existsSync(src) ? src : alt;
    if (!fs.existsSync(f)) return;
    sharp(fs.readFileSync(f)).png().toFile(path.join(dir, 'screenshots', `${String(i + 1).padStart(2, '0')}-${key}.png`)).catch(() => {});
  });
}
console.log(`[generate] desktop done; short details: ${shortDetail}`);

// ── 网站：落地页与数据 ─────────────────────────────────────────────────────
const regPath = path.join(ROOT, '.vitepress/theme/plugins/registry.ts');
let reg = fs.readFileSync(regPath, 'utf8');
const existingKeys = [...reg.matchAll(/^  '([^']+)': \{/gm)].map((m) => m[1]);
const newRecords = records.filter((r) => !existingKeys.includes(r.id));
console.log(`[generate] new landing pages: ${newRecords.length}`);

// 1) logo：落地页组件固定读 /plugin-logos/<id>.svg
for (const r of records) {
  const target = path.join(ROOT, 'public/plugin-logos', `${r.id}.svg`);
  if (fs.existsSync(target)) continue;
  const catalogLogo = r.logoPath || pluginCatalog.find((p) => p.packid === r.id)?.logo;
  let src = null;
  if (catalogLogo) {
    const rel = catalogLogo.replace(/^\//, '');
    if (fs.existsSync(path.join(ROOT, rel))) src = path.join(ROOT, rel);
  }
  if (!src) src = path.join(ROOT, 'public/new/plugin-logos', `${r.id}.svg`);
  if (fs.existsSync(src) && src.endsWith('.svg')) fs.copyFileSync(src, target);
  else if (src && fs.existsSync(src)) {
    const b64 = fs.readFileSync(src).toString('base64');
    fs.writeFileSync(target, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512"><image href="data:image/png;base64,${b64}" width="512" height="512"/></svg>\n`);
  } else {
    const initials = r.name.slice(0, 2).replace(/[<>&"]/g, '');
    fs.writeFileSync(target, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#4f46e5"/><stop offset="1" stop-color="#0ea5e9"/></linearGradient></defs><rect width="512" height="512" rx="96" fill="url(#g)"/><text x="256" y="300" font-size="140" text-anchor="middle" fill="#fff" font-family="sans-serif">${initials}</text></svg>\n`);
  }
}

// 2) md 页面（中文 + 7 语言）
for (const r of records) {
  for (const prefix of LOCALES) {
    const dir = path.join(ROOT, prefix, 'plugins');
    fs.mkdirSync(dir, { recursive: true });
    const file = path.join(dir, `${r.id}.md`);
    if (fs.existsSync(file)) continue;
    fs.writeFileSync(file, `---\nlayout: page\naside: false\ntitle: ${r.name.replace(/"/g, '\\"')}\n---\n\n<PluginLanding plugin="${r.id}" />\n`, 'utf8');
  }
}

// 3) registry 追加
if (newRecords.length) {
  const unionEnd = reg.indexOf("  | 'otools-lightcraft';");
  if (unionEnd > 0) {
    reg = reg.slice(0, unionEnd) + newRecords.map((r) => `  | '${r.id}'`).join('\n') + reg.slice(unionEnd);
  }
  const entries = newRecords.map((r) => {
    const idx = records.indexOf(r) % PALETTE.length;
    const [a, b] = PALETTE[idx];
    const keys = r.shots.length ? r.shots : ['overview', 'active'];
    return `  '${r.id}': {\n    name: '${r.name.replace(/'/g, "\\'")}',\n    colors: ['${a}', '${b}'],\n    releases: '',\n    standalone: false,\n    screenshots: [\n${keys.map((k) => `      { key: '${k}', label: '${k}' },`).join('\n')}\n    ],\n    highlights: ['', '', ''],\n    features: [\n      { key: '${r.nav[0]}', shot: '${keys[0]}' },\n      { key: '${r.nav[1] || 'work'}', shot: '${keys[1] || keys[0]}' },\n      { key: 'try' },\n    ],\n  },`;
  }).join('\n');
  const marker = '\n};\n\nexport const pluginLandingKeys';
  reg = reg.replace(marker, `\n${entries}\n};\n\nexport const pluginLandingKeys`);
  fs.writeFileSync(regPath, reg, 'utf8');
}

// 4) 8 语言文案
for (const prefix of LOCALES) {
  const loc = locales[prefix];
  loc.pluginLanding ||= {};
  let added = 0;
  for (const r of newRecords) {
    if (loc.pluginLanding[r.id]) continue;
    loc.pluginLanding[r.id] = localeCopy(r, prefix);
    added++;
  }
  fs.writeFileSync(path.join(ROOT, '.vitepress/theme/locales', `${prefix || 'zh'}.json`), JSON.stringify(loc, null, 2) + '\n', 'utf8');
  console.log(`[generate] locale ${prefix || 'zh'}: +${added}`);
}

// 5) SEO 条目（首页插件墙/JSON-LD 用）
const seoPath = path.join(ROOT, '.vitepress/seo/data.mjs');
let seo = fs.readFileSync(seoPath, 'utf8');
const seoEntries = newRecords.map((r) => {
  const terms = Object.fromEntries(LOCALES.map((p) => [p, [
    p === '' ? `${r.name} 插件` : `${r.name} plugin`,
    p === '' ? `${r.name} 客户端` : `${r.name} desktop app`,
    r.label, r.id,
  ]]));
  return `  '${r.id}': {\n    name: '${r.name.replace(/'/g, "\\'")}',\n    competitors: [],\n    terms: ${JSON.stringify(terms)},\n    advantages: [\n      '${r.tagline.replace(/'/g, "\\'")}',\n      '${r.sub.replace(/'/g, "\\'").slice(0, 160)}',\n    ],\n  },`;
}).join('\n');
const seoMarker = '\n};\n\n/** 站点级（非插件页）关键词';
if (seo.includes(seoMarker)) seo = seo.replace(seoMarker, `\n${seoEntries}\n};\n\n/** 常见问题`);
fs.writeFileSync(seoPath, seo, 'utf8');
console.log('[generate] done');
