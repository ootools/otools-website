import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { exercise, nodes, attr, action, click, input, text } from './demo-test-utils.mjs';
import { builtinDemos } from './demos/registry.mjs';

const demo = id => builtinDemos[id];

test('new plugin demonstrations have isolated responsive styling and nested pane scrolling', async () => {
  const css = await readFile(new URL('./demos/demos.css', import.meta.url), 'utf8');
  for (const selector of ['.otd-shell', '.otd-rail', '.otd-main', '.otd-body', '.otd-result', '.otd-canvas', '.otd-wave']) {
    assert.match(css, new RegExp(`\\${selector}\\s*\\{`), `${selector} needs a rule`);
  }
  assert.match(css, /@container\s+ot-window/, 'plugin windows need width-aware layout');
  assert.match(css, /overflow:\s*(?:auto|hidden)/, 'dense result panes need bounded scrolling');
  const entry = await readFile(new URL('./index.md', import.meta.url), 'utf8');
  assert.match(entry, /demos\/demos\.css/);
});

test('terminal rejects shell syntax instead of executing it', async () => {
  const result = await exercise('demos/DeveloperPreview.vue', { demo: demo('otools-term') }, [tree => {
    input(attr(tree, 'aria-label', '演示终端命令'), 'rm -rf /; whoami');
    click(action(tree, 'primary'));
  }]);
  const output = text(attr(result.tree, 'data-region', 'result'));
  assert.match(output, /仅支持演示命令/);
  assert.doesNotMatch(output, /root|删除成功/);
});

test('HTTP demo reports malformed URL without creating a response', async () => {
  const result = await exercise('demos/DeveloperPreview.vue', { demo: demo('otools-http') }, [tree => {
    input(attr(tree, 'aria-label', '演示请求地址'), 'javascript:alert(1)');
    click(action(tree, 'primary'));
  }]);
  assert.match(text(result.tree.find(node => node.props?.role === 'alert')), /有效的演示连接地址/);
  assert.match(text(attr(result.tree, 'data-region', 'result')), /等待演示请求/);
});

test('JSON utility reports parse errors and does not evaluate input', async () => {
  const result = await exercise('demos/UtilityPreview.vue', { demo: demo('otools-starfish') }, [tree => {
    input(attr(tree, 'aria-label', '演示 JSON 输入'), '{"x":(()=>globalThis.pwned=true)()}');
    click(action(tree, 'primary'));
  }]);
  assert.match(text(result.tree.find(node => node.props?.role === 'alert')), /有效 JSON/);
  assert.equal(globalThis.pwned, undefined);
});

test('Markdown renders user markup as text, never HTML', async () => {
  const result = await exercise('demos/EditorPreview.vue', { demo: demo('otools-markdown') }, [tree => {
    input(attr(tree, 'aria-label', '演示 Markdown 源码'), '<script>window.pwned=true</script>');
    click(action(tree, 'primary'));
  }]);
  assert.doesNotMatch(result.html, /<script>window\.pwned/);
  assert.match(result.html, /&lt;script&gt;/);
  assert.equal(globalThis.pwned, undefined);
});
