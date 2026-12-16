import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse, compileScript } from '@vue/compiler-sfc';
import * as Vue from 'vue';
import { renderToString } from '@vue/server-renderer';
import { DemoShellStub } from './demo-test-utils.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const components = new Map();

// Compile the actual SFCs; only bundler asset URLs and VitePress's base-path
// context are provided here. Vue, the state model and child components are real.
async function loadComponent(file) {
  if (components.has(file)) return components.get(file);
  const { descriptor } = parse(await readFile(path.join(root, file), 'utf8'));
  let { content } = compileScript(descriptor, {
    id: `fidelity-${file}`,
    inlineTemplate: true,
    templateOptions: { compilerOptions: { hoistStatic: false } },
  });
  const imports = {};
  for (const match of content.matchAll(/^import (.+?) from ['"]([^'"]+)['"];?$/gm)) {
    const [, binding, specifier] = match;
    if (specifier === 'vue') imports[specifier] = Vue;
    else if (specifier === 'vitepress') imports[specifier] = { withBase: (url) => url };
    else if (specifier === './DemoShell.vue') imports[specifier] = { default: DemoShellStub };
    else if (specifier.endsWith('.vue')) imports[specifier] = { default: await loadComponent(specifier.replace('./', '')) };
    else if (specifier.endsWith('.mjs')) imports[specifier] = await import(new URL(specifier, import.meta.url));
    else imports[specifier] = { default: specifier };
    const declaration = binding.startsWith('{')
      ? binding.replace(/\bas\b/g, ':')
      : `{ default: ${binding} }`;
    content = content.replace(match[0], `const ${declaration} = imports[${JSON.stringify(specifier)}];`);
  }
  const component = new Function('imports', content.replace('export default', 'return'))(imports);
  components.set(file, component);
  return component;
}

function nodes(tree) {
  if (!tree || typeof tree !== 'object') return [];
  const children = Array.isArray(tree.children)
    ? tree.children
    : typeof tree.children?.default === 'function' ? tree.children.default() : [];
  return [tree, ...children.flatMap(nodes)];
}

const hasClass = (node, name) => typeof node.props?.class === 'string' && node.props.class.split(' ').includes(name);
const text = (node) => typeof node?.children === 'string'
  ? node.children
  : (Array.isArray(node?.children) ? node.children : []).map(text).join('');
const click = (node) => {
  assert.ok(node, 'the requested rendered control exists');
  assert.equal(typeof node.props.onClick, 'function');
  node.props.onClick({ stopPropagation() {}, preventDefault() {} });
};
const chapter = (index) => (tree) => {
  const nav = nodes(tree).find((node) => hasClass(node, 'otx-chapter-nav'));
  click(nodes(nav).filter((node) => node.type === 'button')[index]);
};

async function panelAfter(actions, file = 'PanelDemo.vue') {
  const Component = await loadComponent(file);
  let result;
  await renderToString(Vue.createSSRApp({
    setup() {
      const render = Component.setup({}, { expose() {} });
      return () => {
        result = render({}, []);
        for (const action of actions) {
          action(result);
          result = render({}, []);
        }
        return result;
      };
    },
  }));
  return nodes(result);
}

const switcher = (tree) => click(nodes(tree).find((node) => hasClass(node, 'otx-panel-switcher')));
const homeMenuItem = (tree) => nodes(tree).find((node) => node.type === 'button' && text(node).trim().startsWith('首页'));

test('opening a Panel plugin does not add native macOS window chrome', async () => {
  const tree = await panelAfter([chapter(1)]);
  assert.ok(tree.some((node) => hasClass(node, 'otx-plugin-surface--panel')));
  assert.ok(!tree.some((node) => hasClass(node, 'otx-window-titlebar')));
  assert.ok(!tree.some((node) => hasClass(node, 'otx-traffic')));
});

test('the Panel stacks task switches inside one window', async () => {
  const tree = await panelAfter([chapter(2)]);
  assert.ok(tree.some((node) => hasClass(node, 'otx-task-stack')));
  assert.ok(!tree.some((node) => hasClass(node, 'otx-window-titlebar')));
  assert.ok(!tree.some((node) => node.props?.role === 'tablist'));
});

test('the left switcher includes Home and can return without closing plugins', async () => {
  let homeItem;
  const tree = await panelAfter([
    chapter(2),
    (vnode) => {
      homeItem = homeMenuItem(vnode);
      assert.ok(homeItem, '首页 must be the first switcher choice');
      click(homeItem);
    },
    switcher,
  ]);
  assert.ok(tree.some((node) => hasClass(node, 'otx-panel-home')));
  assert.ok(tree.some((node) => node.type === 'button' && text(node).includes('章鱼Git')));
  assert.ok(tree.some((node) => node.type === 'button' && text(node).includes('鲨鱼数据库')));
});

test('Hero Git workspace is code-rendered even when a legacy screenshot URL is supplied', async () => {
  const Component = await loadComponent('PluginSurface.vue');
  const html = await renderToString(Vue.createSSRApp(Component, {
    id: 'git', app: { label: '章鱼Git', short: 'Git' },
    shotUrl: '/plugins/otools-git/workspace-zh-CN-dark.webp',
  }));
  assert.ok(html.includes('data-workspace="git"'));
  assert.ok(html.includes('src/Panel.vue'));
  assert.ok(!html.includes('/plugins/otools-git/workspace'));
});

test('a single opened plugin still offers Home in the left switcher', async () => {
  let item;
  await panelAfter([chapter(1), switcher, (vnode) => { item = homeMenuItem(vnode); }]);
  assert.ok(item, 'one plugin must not hide the Home menu');
});

test('the market opens its catalog instead of a large placeholder icon', async () => {
  const Component = await loadComponent('PluginSurface.vue');
  const html = await renderToString(Vue.createSSRApp(Component, {
    id: 'market', app: { label: '插件市场', short: '插件市场' }, iconUrl: '/otools-logo-white.svg', shotUrl: '',
  }));
  assert.ok(html.includes('全部插件'));
  assert.ok(html.includes('PDFCraft'));
  assert.ok(!html.includes('otx-placeholder-orb'));
});

test('the plugin pill close button closes the plugin rather than acting as Home', async () => {
  const tree = await panelAfter([
    chapter(1),
    (vnode) => click(nodes(vnode).find((node) => node.type === 'button' && node.props?.['aria-label'] === '关闭当前任务')),
  ]);
  assert.ok(tree.some((node) => hasClass(node, 'otx-panel-home')));
  assert.ok(!tree.some((node) => hasClass(node, 'otx-plugin-pill')));
  assert.ok(!tree.some((node) => hasClass(node, 'otx-plugin-surface--panel')));
});


test('changing the lower Git scene loads its own logo instead of a broken relative SVG', async () => {
  const tree = await panelAfter([
    (vnode) => click(nodes(vnode).find((node) => node.props?.['aria-label'] === '显示Git演示')),
  ], 'PluginStories.vue');
  const brand = tree.find((node) => hasClass(node, 'otx-stage-brand'));
  const logo = nodes(brand).find((node) => node.type === 'img');
  assert.equal(logo?.props.src, '/plugin-logos/otools-git.svg');
});


const pluginCard = (tree, name) => nodes(tree).find((node) => hasClass(node, 'otx-plugin-card') && node.props.title === name);

function openPanelHome(tree) {
  click(nodes(tree).find((node) => node.props?.['aria-label'] === '显示或隐藏 OTools Panel'));
}

function enterPanelQuery(tree, value) {
  const field = nodes(tree).find((node) => node.props?.['aria-label'] === '搜索功能或打开插件');
  assert.equal(typeof field?.props.onInput, 'function');
  field.props.onInput({ currentTarget: { value } });
}

test('the Panel switcher shows no visible count and is still named and operable', async () => {
  const tree = await panelAfter([chapter(2), switcher]);
  const control = tree.find((node) => hasClass(node, 'otx-panel-switcher'));
  assert.equal(control?.props['aria-label'], '切换任务');
  assert.equal(text(control).trim(), '');
  assert.ok(tree.some((node) => node.props?.role === 'menuitemradio'));
});

test('Panel home lists the actual logos for the full catalog, not only the recent tools', async () => {
  const tree = await panelAfter([openPanelHome]);
  const catalog = tree.find((node) => hasClass(node, 'otx-panel-grid--catalog'));
  const cards = nodes(catalog).filter((node) => hasClass(node, 'otx-plugin-card'));
  assert.ok(cards.length > 90, `only ${cards.length} tools shown`);
  for (const name of ['章鱼Git', '插件市场', 'V2EX 社区', '斗地主', 'UniPlayer 播放器', '正则工具箱']) {
    const card = pluginCard(catalog, name);
    assert.ok(card, name);
    const icon = nodes(card).find((node) => node.type === 'img');
    assert.match(icon?.props.src, /^\/(?:new\/)?(?:plugin-logos\/|otools-logo-white\.svg)/);
  }
});

test('an independent plugin is searchable and opens the explanatory preview', async () => {
  const tree = await panelAfter([
    openPanelHome,
    (vnode) => enterPanelQuery(vnode, 'v2ex'),
    (vnode) => click(pluginCard(vnode, 'V2EX 社区')),
  ]);
  const surface = tree.find((node) => hasClass(node, 'otx-plugin-surface--panel'));
  assert.ok(surface, 'an independent plugin can be opened from its search result');
  assert.equal(nodes(surface).find((node) => node.props?.id === 'otools-v2ex' && node.props.app)?.props.app.label, 'V2EX 社区');
});

test('focusing or scrolling the Panel takes over the tour without changing its current query', async () => {
  const tree = await panelAfter([
    chapter(0),
    (vnode) => {
      const body = nodes(vnode).find((node) => hasClass(node, 'otx-window-content'));
      assert.equal(typeof body?.props.onWheelPassive, 'function');
      body.props.onWheelPassive();
    },
  ]);
  assert.ok(tree.some((node) => hasClass(node, 'otx-desktop') && hasClass(node, 'is-manual')));
  assert.ok(tree.some((node) => node.props?.['aria-label'] === '播放演示'));
  assert.equal(tree.find((node) => node.type === 'input')?.props.value, 'git');
  assert.equal(typeof tree.find((node) => hasClass(node, 'otx-desktop'))?.props.onFocusin, 'function');
});

test('the cursor anchors exist on the real controls, including the full-grid launch targets', async () => {
  const tree = await panelAfter([openPanelHome]);
  const dock = tree.find((node) => node.props?.['aria-label'] === '显示或隐藏 OTools Panel');
  const field = tree.find((node) => hasClass(node, 'otx-panel-search'));
  assert.equal(dock?.props['data-tour'], 'dock');
  assert.equal(field?.props['data-tour'], 'search');
  for (const id of ['git', 'dbm']) {
    assert.ok(tree.some((node) => node.type === 'button' && node.props?.['data-plugin-id'] === id));
  }
  const stacked = await panelAfter([chapter(2)]);
  assert.ok(stacked.some((node) => node.props?.['data-task-id'] === 'dbm'));
});


// Exercise the real compiled component event handlers with persistent setup state.
async function previewAfter(file, actions = [], props = {}) {
  const Component = await loadComponent(file);
  let rendered;
  await renderToString(Vue.createSSRApp({
    setup() {
      const render = Component.setup(props, { expose() {}, emit() {} });
      return () => {
        rendered = render({}, []);
        for (const action of actions) {
          action(nodes(rendered));
          rendered = render({}, []);
        }
        return rendered;
      };
    },
  }));
  return nodes(rendered);
}
const byLabel = (tree, label) => tree.find((node) => node.props?.['aria-label'] === label);
const byAttr = (tree, key, value) => tree.find((node) => node.props?.[key] === value);
const input = (node, value) => {
  assert.ok(node, 'the input exists');
  node.props.onUpdateModelValue ? node.props.onUpdateModelValue(value)
    : node.props['onUpdate:modelValue'] ? node.props['onUpdate:modelValue'](value)
      : node.props.onInput({ target: { value }, currentTarget: { value } });
};

for (const [id, label] of [['dbm', '鲨鱼数据库'], ['android-mirror', '安卓镜像']]) {
  test(`Hero ${id} renders a code workspace rather than a screenshot`, async () => {
    const Component = await loadComponent('PluginSurface.vue');
    const html = await renderToString(Vue.createSSRApp(Component, {
      id, app: { label }, shotUrl: '/plugins/legacy-preview.webp',
    }));
    assert.ok(html.includes(`data-workspace="${id}"`));
    assert.ok(!html.includes('/plugins/legacy-preview.webp'));
    assert.ok(html.includes('演示'));
  });
}

test('unsupported Hero plugins never fall back to a screenshot', async () => {
  const Component = await loadComponent('PluginSurface.vue');
  const html = await renderToString(Vue.createSSRApp(Component, {
    id: 'unknown', app: { packid: 'unknown-plugin', label: '未知插件' }, shotUrl: '/plugins/legacy-preview.webp',
  }));
  assert.ok(html.includes('暂未提供'));
  assert.ok(!html.includes('/plugins/legacy-preview.webp'));
});

test('Git selecting a changed file updates the actual Diff content', async () => {
  const tree = await previewAfter('GitPreview.vue', [
    (tree) => click(byAttr(tree, 'data-file', 'src/theme.css')),
  ]);
  assert.ok(text(byAttr(tree, 'data-region', 'diff')).includes('--ot-color-primary'));
  assert.equal(byAttr(tree, 'data-file', 'src/theme.css').props['aria-pressed'], true);
});

test('Git staging a file updates the staged count and can be undone', async () => {
  let countAfterStaging;
  const tree = await previewAfter('GitPreview.vue', [
    (tree) => byLabel(tree, '暂存 src/Panel.vue').props.onChange({ target: { checked: true } }),
    (tree) => {
      countAfterStaging = byAttr(tree, 'data-region', 'staged-count').children;
      byLabel(tree, '取消暂存 src/Panel.vue').props.onChange({ target: { checked: false } });
    },
  ]);
  assert.equal(String(countAfterStaging), '2');
  assert.equal(String(byAttr(tree, 'data-region', 'staged-count').children), '1');
});

test('Git history tab renders commits and returns to the workspace', async () => {
  let history;
  const tree = await previewAfter('GitPreview.vue', [
    (tree) => click(byLabel(tree, '查看提交历史')),
    (tree) => { history = text(byAttr(tree, 'data-region', 'history')); click(byLabel(tree, '查看工作区')); },
  ]);
  assert.ok(history.includes('feat: 支持在 Panel 中切换插件'));
  assert.ok(byAttr(tree, 'data-region', 'diff'));
});

test('database filtering is case-insensitive and reports an empty result', async () => {
  let filtered;
  const tree = await previewAfter('DatabasePreview.vue', [
    (tree) => input(byLabel(tree, '筛选数据库记录'), 'ALICE'),
    (tree) => { filtered = tree.filter((node) => node.type === 'tbody').map(text).join(''); input(byLabel(tree, '筛选数据库记录'), 'missing-user'); },
  ]);
  assert.ok(filtered.includes('alice@example.com'));
  assert.ok(!filtered.includes('bob@example.com'));
  assert.ok(tree.some((node) => text(node).includes('没有匹配的记录')));
});

test('switching database tables clears old filters and changes columns and rows', async () => {
  const tree = await previewAfter('DatabasePreview.vue', [
    (tree) => input(byLabel(tree, '筛选数据库记录'), 'alice'),
    (tree) => click(byAttr(tree, 'data-table', 'orders')),
  ]);
  assert.equal(byLabel(tree, '筛选数据库记录').props.value, '');
  assert.ok(tree.some((node) => node.type === 'th' && text(node).includes('amount')));
  assert.ok(tree.some((node) => node.type === 'tbody' && text(node).includes('OT-1024')));
});

test('database header sorts numeric records and structure view exposes column types', async () => {
  let first;
  const tree = await previewAfter('DatabasePreview.vue', [
    (tree) => click(byAttr(tree, 'data-sort', 'id')),
    (tree) => { first = text(tree.find((node) => node.type === 'tbody').children[0]); click(byLabel(tree, '查看表结构')); },
  ]);
  assert.ok(first.startsWith('10238'));
  assert.ok(tree.some((node) => node.type === 'tbody' && text(node).includes('varchar(64)')));
});

test('Android workspace selects a device and toggles the demo stream', async () => {
  let stopped;
  const tree = await previewAfter('AndroidPreview.vue', [
    (tree) => click(byAttr(tree, 'data-device', 'xiaomi')),
    (tree) => click(byLabel(tree, '停止演示投屏')),
    (tree) => { stopped = !!byLabel(tree, '开始演示投屏'); click(byLabel(tree, '开始演示投屏')); },
  ]);
  assert.equal(stopped, true);
  assert.ok(text(byAttr(tree, 'data-region', 'device-name')).includes('Xiaomi 14'));
  assert.ok(byAttr(tree, 'data-region', 'phone'));
});

test('Android rotation, browser, Home and file pane are live DOM controls', async () => {
  let browserShown;
  const tree = await previewAfter('AndroidPreview.vue', [
    (tree) => click(byLabel(tree, '旋转演示屏幕')),
    (tree) => click(byLabel(tree, '打开演示浏览器')),
    (tree) => { browserShown = !!byAttr(tree, 'data-region', 'phone-browser'); click(byLabel(tree, '返回演示主屏幕')); },
    (tree) => click(byLabel(tree, '切换演示文件面板')),
  ]);
  assert.equal(browserShown, true);
  assert.equal(byLabel(tree, '旋转演示屏幕').props['aria-pressed'], true);
  assert.ok(byAttr(tree, 'data-region', 'phone-home'));
  assert.ok(byAttr(tree, 'data-region', 'device-files'));
});

test('opened Panel plugins retain keyed workspaces when switching away or returning Home', async () => {
  const tree = await panelAfter([chapter(2)]);
  const surfaces = tree.filter((node) => hasClass(node, 'otx-plugin-surface--panel'));
  assert.equal(surfaces.length, 2);
  assert.ok(surfaces.some((node) => node.key === 'git'));
  assert.ok(surfaces.some((node) => node.key === 'dbm'));
});

test('a demo Git commit requires a message and staged files and changes only local history', async () => {
  let initiallyDisabled;
  const tree = await previewAfter('GitPreview.vue', [
    (tree) => { initiallyDisabled = byLabel(tree, '提交演示变更').props.disabled; input(byLabel(tree, '演示提交信息'), 'docs: 本地交互演示'); },
    (tree) => click(byLabel(tree, '提交演示变更')),
    (tree) => { assert.equal(String(byAttr(tree, 'data-region', 'staged-count').children), '0'); click(byLabel(tree, '查看提交历史')); },
  ]);
  assert.equal(initiallyDisabled, true);
  assert.ok(text(byAttr(tree, 'data-region', 'history')).includes('docs: 本地交互演示'));
  assert.ok(tree.some((node) => node.props?.role === 'status' && text(node).includes('仅更新网页演示')));
});

test('database whitespace filters match all rows and changing tables resets descending sort', async () => {
  const tree = await previewAfter('DatabasePreview.vue', [
    (tree) => input(byLabel(tree, '筛选数据库记录'), '   '),
    (tree) => click(byAttr(tree, 'data-sort', 'id')),
    (tree) => click(byAttr(tree, 'data-table', 'orders')),
  ]);
  assert.equal(byLabel(tree, '筛选数据库记录').props.value, '');
  assert.equal(tree.find((node) => node.type === 'th' && node.props?.['aria-sort'])?.props['aria-sort'], 'ascending');
  assert.ok(text(tree.find((node) => node.type === 'tbody')).startsWith('1'));
});

test('Android Back leaves the demo browser and paused devices cannot open apps', async () => {
  const tree = await previewAfter('AndroidPreview.vue', [
    (tree) => click(byLabel(tree, '打开演示浏览器')),
    (tree) => click(byLabel(tree, '演示返回')),
    (tree) => { assert.ok(byAttr(tree, 'data-region', 'phone-home')); click(byLabel(tree, '停止演示投屏')); },
  ]);
  assert.ok(byLabel(tree, '开始演示投屏'));
  assert.ok(!byAttr(tree, 'data-region', 'phone-browser'));
});

test('Panel workspaces stay mounted while switching stacked tasks or returning Home', async () => {
  const stacked = await panelAfter([chapter(2)]);
  assert.equal(stacked.filter((node) => hasClass(node, 'otx-plugin-surface--panel')).length, 2);
  const hidden = await panelAfter([chapter(1), openPanelHome]);
  assert.ok(hidden.some((node) => node.props?.id === 'git' && node.props.app));
});

test('Concat opens as a third stacked task with its interactive timeline', async () => {
  const tree = await panelAfter([chapter(3)]);
  assert.equal(tree.filter((node) => hasClass(node, 'otx-plugin-surface--panel')).length, 3);
  assert.ok(tree.some((node) => node.props?.['data-task-id'] === 'otools-concat' && node.props['aria-pressed']));
});

test('wheel and touch on either workspace take over the tour without focusing a control', async () => {
  for (const [index, handler] of [[1, 'onWheelPassive'], [2, 'onTouchstartPassive']]) {
    const tree = await panelAfter([chapter(index), (vnode) => {
      const content = nodes(vnode).find(n => hasClass(n, 'otx-window-content'));
      assert.equal(typeof content.props[handler], 'function');
      content.props[handler]();
    }]);
    assert.ok(tree.some(n => hasClass(n, 'otx-desktop') && hasClass(n, 'is-manual')));
  }
});

test('choosing an open plugin restores focus to the Panel switcher', async () => {
  let focused = false;
  await panelAfter([chapter(2), switcher, (vnode) => {
    const parts = nodes(vnode);
    parts.find(n => hasClass(n, 'otx-desktop')).props.ref.value = {
      querySelector: selector => selector === '.otx-panel-switcher' ? { focus() { focused = true; } } : null,
    };
    click(byAttr(parts, 'data-tour', 'panel-dbm'));
  }]);
  await Vue.nextTick();
  assert.ok(focused);
});

test('staging from a focused checkbox follows that same file into its new group', async () => {
  let focused = false;
  await previewAfter('GitPreview.vue', [(tree) => {
    const target = { checked: true, ownerDocument: {} };
    target.ownerDocument.activeElement = target;
    const next = { focus() { focused = true; } };
    target.closest = () => ({ querySelector: selector => selector === '[data-stage="src/Panel.vue"]' ? next : null });
    byLabel(tree, '暂存 src/Panel.vue').props.onChange({ target });
  }, (tree) => assert.equal(byLabel(tree, '取消暂存 src/Panel.vue').props['data-stage'], 'src/Panel.vue')]);
  await Vue.nextTick();
  assert.ok(focused);
});

test('committing the selected file advances the diff and committing all reaches a clean workspace', async () => {
  const submit = tree => { input(byLabel(tree, '演示提交信息'), 'demo'); click(byLabel(tree, '提交演示变更')); };
  const tree = await previewAfter('GitPreview.vue', [
    tree => click(byAttr(tree, 'data-file', 'src/theme.css')),
    submit,
    tree => {
      assert.equal(byAttr(tree, 'data-file', 'src/Panel.vue').props['aria-pressed'], true);
      for (const n of tree.filter(n => n.props?.['aria-label']?.startsWith('暂存 '))) n.props.onChange({target: {checked: true}});
    }, submit,
  ]);
  assert.ok(!byAttr(tree, 'data-region', 'diff'));
  assert.ok(tree.some(n => text(n).includes('没有待提交的变更')));
});

test('two mounted Git instances associate each message label with its own field', async () => {
  const Git = await loadComponent('GitPreview.vue');
  const html = await renderToString(Vue.createSSRApp({ render: () => Vue.h('div', [Vue.h(Git), Vue.h(Git)]) }));
  const ids = [...html.matchAll(/<textarea id="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, 2);
  assert.deepEqual([...html.matchAll(/<label for="([^"]+)"/g)].map(m => m[1]), ids);
});

test('new-file diff statistics describe the actual seven added lines', async () => {
  const tree = await previewAfter('GitPreview.vue', [tree => click(byAttr(tree, 'data-file', 'src/launcher.ts'))]);
  assert.match(text(tree.find(n => hasClass(n, 'otw-diff-heading'))), /\+7/);
  assert.match(text(byAttr(tree, 'data-region', 'diff')), /@@ -0,0 \+1,7 @@/);
});
