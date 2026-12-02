import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const source = await readFile(path.join(path.dirname(fileURLToPath(import.meta.url)), 'PanelDemo.vue'), 'utf8');

test('scene selectors use a button group instead of incomplete tab semantics', () => {
  assert.ok(source.includes('class="otx-chapter-nav" role="group" aria-label="Panel 演示章节"'));
  assert.ok(source.includes(':aria-pressed="currentChapterIndex === index"'));
  assert.ok(!source.includes('class="otx-chapter-nav" role="tablist"'));
});

test('stacked tasks expose named buttons and selected state in one Panel', () => {
  assert.ok(source.includes('class="otx-task-stack" role="group" aria-label="已打开任务"'));
  assert.ok(source.includes(':data-task-id="id"'));
  assert.ok(source.includes(':aria-pressed="state.panelId === id"'));
  assert.ok(source.includes('class="otx-task-close"'));
  assert.ok(source.includes(':aria-label="`关闭${apps[id].label}`"'));
});

test('the old open-mode switch and separate Tabs window are absent', () => {
  assert.doesNotMatch(source, /otx-open-mode/);
  assert.doesNotMatch(source, /otx-tab-list/);
  assert.doesNotMatch(source, /otools Tabs/);
  assert.doesNotMatch(source, /state\.tabId|state\.tabIds/);
});
