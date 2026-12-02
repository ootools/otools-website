import test from 'node:test';
import assert from 'node:assert/strict';
import { pluginCatalog } from './plugin-catalog.mjs';
import { builtinDemos } from './demos/registry.mjs';
import { independentDemos } from './demos/independent-registry.mjs';
import { findPlugins } from './panel-model.mjs';
import { exercise, loadSFC, Vue, renderToString, text, attr, action, click } from './demo-test-utils.mjs';

const standaloneCatalog = pluginCatalog.filter((plugin) => !builtinDemos[plugin.packid]);

test('independent plugin registry covers every catalog entry outside the built-in demos', () => {
  assert.deepEqual(
    Object.keys(independentDemos).sort(),
    standaloneCatalog.map((plugin) => plugin.packid).sort(),
  );
  for (const demo of Object.values(independentDemos)) {
    assert.equal(demo.family, 'Independent');
    assert.ok(demo.kind && demo.action && demo.expected, demo.id);
    assert.ok(demo.navigation.length >= 3, demo.id);
    assert.ok(findPlugins('').some((app) => app.packid === demo.id), demo.id + ' in launcher');
  }
});

for (const [id, demo] of Object.entries(independentDemos)) {
  test(`${id} opens a local interactive independent preview`, async () => {
    const Surface = await loadSFC(new URL('./PluginSurface.vue', import.meta.url));
    const app = findPlugins('').find((item) => item.packid === id);
    const html = await renderToString(Vue.createSSRApp(Surface, { id: app.id, app }));
    assert.ok(!html.includes('otx-plugin-unavailable'), id);
    assert.ok(html.includes('网页演示'), id);
    assert.ok(!html.includes('legacy-preview') && !html.includes('screenshot'), id);
  });

  test(`${id} changes its independent result pane through the primary action`, async () => {
    let before;
    const result = await exercise(`demos/IndependentPreview.vue`, { demo }, [
      (tree) => {
        before = text(attr(tree, 'data-region', 'result'));
        const primary = action(tree, 'primary');
        assert.ok(primary, id + ': ' + demo.action);
        click(primary);
      },
    ]);
    const after = text(attr(result.tree, 'data-region', 'result'));
    assert.notEqual(after, before, id + ': result did not change');
    assert.ok(after.includes(demo.expected), `${id}: expected ${demo.expected}`);
    assert.ok(result.html.includes('仅在网页中'), id);
  });
}

test('independent preview stays offline and renders user text as Vue text', async () => {
  const source = await import('node:fs/promises').then(({ readFile }) => readFile(new URL('./demos/IndependentPreview.vue', import.meta.url), 'utf8'));
  assert.doesNotMatch(source, /\b(?:fetch|WebSocket|XMLHttpRequest)\s*\(/);
  assert.doesNotMatch(source, /__TAURI__|otools_host|innerHTML/);
});
