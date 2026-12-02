import { readFile } from 'node:fs/promises';
import { parse, compileScript } from '@vue/compiler-sfc';
import * as Vue from 'vue';
import { renderToString } from '@vue/server-renderer';
const cache = new Map();
export async function loadSFC(url) {
  const key = String(url); if (cache.has(key)) return cache.get(key);
  const { descriptor } = parse(await readFile(url, 'utf8'));
  let { content } = compileScript(descriptor, { id: key, inlineTemplate: true, templateOptions: { compilerOptions: { hoistStatic: false } } });
  const imports = {};
  for (const match of content.matchAll(/^import (.+?) from ['"]([^'"]+)['"];?$/gm)) {
    const [, binding, name] = match;
    imports[name] = name === 'vue' ? Vue : name === 'vitepress' ? { withBase: p => p }
      : name.endsWith('.vue') ? { default: await loadSFC(new URL(name, url)) } : await import(new URL(name, url));
    content = content.replace(match[0], `const ${binding.startsWith('{') ? binding.replace(/\bas\b/g, ':') : `{default:${binding}}`} = imports[${JSON.stringify(name)}];`);
  }
  const component = new Function('imports', content.replace('export default', 'return'))(imports);
  cache.set(key, component); return component;
}
export function nodes(node) {
  if (!node || typeof node !== 'object') return [];
  const children = Array.isArray(node.children) ? node.children : typeof node.children?.default === 'function' ? node.children.default() : [];
  return [node, ...children.flatMap(nodes)];
}
export const text = node => typeof node?.children === 'string' ? node.children : (Array.isArray(node?.children) ? node.children : []).map(text).join('');
export const attr = (tree, key, value) => tree.find(n => n.props?.[key] === value);
export const action = (tree, name) => attr(tree, 'data-action', name);
export function click(node) { if (!node) throw Error('Missing control'); return node.props.onClick({ preventDefault() {}, stopPropagation() {} }); }
export function input(node, value) { if (!node) throw Error('Missing field'); node.props['onUpdate:modelValue']?.(value); }
export async function exercise(file, props, steps = []) {
  const Component = await loadSFC(new URL(file, import.meta.url)); let last;
  const html = await renderToString(Vue.createSSRApp({ setup() {
    const render = Component.setup(props, { expose() {}, emit() {} });
    return () => { last = render({}, []); for (const step of steps) { step(nodes(last)); last = render({}, []); } return last; };
  } }));
  return { tree: nodes(last), html };
}
export { Vue, renderToString };
