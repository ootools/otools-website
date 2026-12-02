import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const css = () => readFile(path.join(root, 'workspaces.css'), 'utf8');

test('code workspaces have route-local responsive layout styles', async () => {
  const source = await css();
  for (const selector of ['.otw-workspace', '.otw-sidebar', '.otw-main', '.otw-data-table', '.otw-phone']) {
    assert.match(source, new RegExp(`\\${selector}\\s*\\{`), `${selector} needs a base rule`);
  }
  assert.match(source, /@media\s*\(max-width:\s*680px\)/, 'mobile workspace rules are required');
  assert.match(source, /@media\s*\(max-width:\s*390px\)/, 'narrow phone workspace rules are required');
  assert.match(source, /overflow:\s*(?:auto|hidden)/, 'workspace panes need bounded overflow');
});
