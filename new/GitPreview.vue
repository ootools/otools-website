<script setup>
import { computed, nextTick, ref, useId } from 'vue';
import StoryIcon from './StoryIcon.vue';
import WorkspaceIcon from './WorkspaceIcon.vue';

const messageId = useId();
const view = ref('workspace');
const selected = ref('src/Panel.vue');
const staged = ref(['src/theme.css']);
const message = ref('');
const notice = ref('');
const committed = ref([]);
const history = ref([
  { hash: 'a91e7c2', title: 'feat: 支持在 Panel 中切换插件', time: '10 分钟前', branch: 'main' },
  { hash: 'c24f8b1', title: 'style: 统一工具箱主题色', time: '35 分钟前' },
  { hash: 'e05d3a9', title: 'fix: 保留已打开的插件状态', time: '1 小时前' },
  { hash: 'b17c4d6', title: 'feat: 新增任务堆叠工作区', time: '昨天' },
]);
const files = [
  { path: 'src/Panel.vue', status: 'M', lines: [
    ['context', '  <script setup>'], ['context', "  import { ref } from 'vue'"],
    ['remove', '- const activePlugin = ref(null)'], ['add', '+ const openedPlugins = ref([])'],
    ['add', '+ const activePlugin = ref(null)'], ['context', ''],
    ['context', '  function openPlugin(plugin) {'], ['remove', '-   activePlugin.value = plugin'],
    ['add', '+   openedPlugins.value.push(plugin)'], ['add', '+   activePlugin.value = plugin.id'],
    ['context', '  }'], ['context', ''], ['add', '+ // 切换插件，保留各自的工作状态'],
    ['add', '+ function switchPlugin(id) {'], ['add', '+   activePlugin.value = id'], ['add', '+ }'],
  ] },
  { path: 'src/theme.css', status: 'M', lines: [
    ['context', '  :root {'], ['remove', '-   --ot-color-primary: #409eff;'],
    ['add', '+   --ot-color-primary: #6ca8f5;'], ['add', '+   --ot-panel-bg: #23252b;'],
    ['add', '+   --ot-panel-radius: 12px;'], ['context', '  }'], ['context', ''],
    ['add', '+ .plugin-workspace {'], ['add', '+   min-width: 0;'], ['add', '+   height: 100%;'], ['add', '+ }'],
  ] },
  { path: 'src/launcher.ts', status: 'A', lines: [
    ['add', '+ export function launch(id: string) {'], ['add', '+   return {'], ['add', '+     id,'],
    ['add', "+     destination: 'panel',"], ['add', '+     preserveState: true,'], ['add', '+   }'], ['add', '+ }'],
  ] },
  { path: 'README.md', status: 'M', lines: [
    ['context', '  # OTools'], ['context', ''], ['remove', '- 桌面工具箱'],
    ['add', '+ 桌面工具，随手打开。'], ['add', '+ 在 Panel 搜索，在任务堆叠中并行。'],
    ['add', '+ 所有工具，都有自己的工作区。'],
  ] },
];
const activeFile = computed(() => files.find(file => file.path === selected.value));
const diffStats = computed(() => {
  const lines = activeFile.value?.lines ?? [];
  const plus = lines.filter(([kind]) => kind === 'add').length;
  const minus = lines.filter(([kind]) => kind === 'remove').length;
  return { plus, minus, before: lines.length - plus, after: lines.length - minus };
});
const groups = computed(() => [
  { label: '已暂存文件', staged: true, files: files.filter((file) => staged.value.includes(file.path)) },
  { label: '未暂存文件', staged: false, files: files.filter((file) => !staged.value.includes(file.path) && !committed.value.includes(file.path)) },
]);
const canCommit = computed(() => !!message.value.trim() && staged.value.length > 0);
async function stage(path, checkbox) {
  const list = checkbox.ownerDocument?.activeElement === checkbox ? checkbox.closest('.otw-file-lists') : null;
  const checked = checkbox.checked;
  staged.value = checked ? [...new Set([...staged.value, path])] : staged.value.filter((item) => item !== path);
  if (list) {
    await nextTick();
    list.querySelector(`[data-stage="${path}"]`)?.focus();
  }
}
function commitDemo() {
  if (!canCommit.value) return;
  history.value = [{ hash: 'demo-' + (history.value.length + 1), title: message.value.trim(), time: '刚刚 · 网页演示', branch: 'main' }, ...history.value.map((item) => ({ ...item, branch: undefined }))];
  committed.value = [...committed.value, ...staged.value];
  if (committed.value.includes(selected.value)) {
    selected.value = files.find(file => !committed.value.includes(file.path))?.path ?? null;
  }
  staged.value = [];
  message.value = '';
  notice.value = '仅更新网页演示，未提交到真实仓库';
}
</script>

<template>
  <div class="otw-workspace otw-git" data-workspace="git">
    <aside class="otw-sidebar otw-git-repos" aria-label="演示项目仓库">
      <div class="otw-side-title"><WorkspaceIcon name="folder" /><strong>项目仓库</strong><span class="otw-count">3</span></div>
      <div class="otw-side-hint">网页演示 · 本机未连接</div>
      <div class="otw-repo is-selected"><i class="otw-git-mark">⌘</i><div><strong>otools</strong><small>{{ history.length }} 次演示提交</small></div><span class="otw-count">{{ files.length - committed.length }}</span></div>
      <div class="otw-repo"><i class="otw-git-mark">⌘</i><div><strong>otools-website</strong><small>官网与使用文档</small></div></div>
      <div class="otw-repo"><i class="otw-git-mark">⌘</i><div><strong>plugin-sdk</strong><small>插件开发工具</small></div></div>
      <div class="otw-side-bottom"><WorkspaceIcon name="branch" /> main <span>本地示例</span></div>
    </aside>
    <div class="otw-main">
      <header class="otw-toolbar">
        <div class="otw-segments" role="group" aria-label="Git 视图">
          <button type="button" :class="{ 'is-active': view === 'workspace' }" :aria-pressed="view === 'workspace'" aria-label="查看工作区" @click="view = 'workspace'"><WorkspaceIcon name="folder" />工作区</button>
          <button type="button" :class="{ 'is-active': view === 'history' }" :aria-pressed="view === 'history'" aria-label="查看提交历史" @click="view = 'history'"><WorkspaceIcon name="history" />提交历史</button>
        </div>
        <div class="otw-remote-actions" aria-label="远程操作未连接"><span><WorkspaceIcon name="pull" />拉取</span><span><WorkspaceIcon name="push" />推送</span><span><WorkspaceIcon name="branch" />分支</span></div>
        <span class="otw-demo-tag">网页演示</span>
      </header>
      <div class="otw-branch-bar"><WorkspaceIcon name="branch" /><span>工作树 / 分支：</span><b>main</b><span class="otw-muted">默认</span><span class="otw-spacer"></span><small>otools / {{ view === 'workspace' ? '工作区' : '提交历史' }}</small></div>
      <div v-if="view === 'workspace'" class="otw-git-content">
        <div class="otw-git-changes">
          <div class="otw-file-lists">
            <section v-for="group in groups" :key="group.label" class="otw-file-group">
              <h3>{{ group.label }}<span class="otw-count" :data-region="group.staged ? 'staged-count' : undefined">{{ group.files.length }}</span></h3>
              <div v-for="file in group.files" :key="file.path" class="otw-file-row" :class="{ 'is-selected': selected === file.path }">
                <input type="checkbox" :data-stage="file.path" :checked="group.staged" :aria-label="(group.staged ? '取消暂存 ' : '暂存 ') + file.path" @change="stage(file.path, $event.target)" />
                <button type="button" :data-file="file.path" :aria-pressed="selected === file.path" @click="selected = file.path"><WorkspaceIcon name="file" /><span>{{ file.path }}</span><b :class="file.status === 'A' ? 'otw-added' : 'otw-modified'">{{ file.status }}</b></button>
              </div>
              <p v-if="!group.files.length" class="otw-empty-small">暂无文件</p>
            </section>
          </div>
          <form class="otw-commit" @submit.prevent="commitDemo">
            <label :for="messageId"><span>提交信息</span><small>本地演示</small></label>
            <textarea :id="messageId" v-model="message" aria-label="演示提交信息" placeholder="描述这次变更…" maxlength="200" rows="2"></textarea>
            <button type="button" class="otw-primary-button" aria-label="提交演示变更" :disabled="!canCommit" @click="commitDemo"><StoryIcon name="check" />提交演示变更</button>
          </form>
        </div>
        <section v-if="activeFile" class="otw-diff" aria-label="文件差异">
          <div class="otw-diff-heading"><WorkspaceIcon name="file" /><strong>{{ activeFile.path }}</strong><span class="otw-added">+{{ diffStats.plus }}</span><span class="otw-removed">−{{ diffStats.minus }}</span><small>统一比较</small></div>
          <div class="otw-diff-code" data-region="diff" tabindex="0" aria-label="可滚动的代码差异">
            <div class="otw-diff-hunk">@@ -{{ diffStats.before ? 1 : 0 }},{{ diffStats.before }} +{{ diffStats.after ? 1 : 0 }},{{ diffStats.after }} @@</div>
            <div v-for="(line, index) in activeFile.lines" :key="index" class="otw-code-line" :class="'is-' + line[0]"><span class="otw-line-number">{{ index + 1 }}</span><code>{{ line[1] }}</code></div>
          </div>
        </section>
        <p v-else class="otw-empty-small">没有待提交的变更</p>
      </div>
      <section v-else class="otw-history" data-region="history" aria-label="演示提交历史">
        <div class="otw-history-heading">提交记录 <span class="otw-muted">main · {{ history.length }} 次提交</span></div>
        <div v-for="entry in history" :key="entry.hash" class="otw-history-row"><span class="otw-history-dot"></span><div><strong>{{ entry.title }}</strong><small>OTools 团队 · {{ entry.time }}</small></div><span v-if="entry.branch" class="otw-branch-label">{{ entry.branch }}</span><code>{{ entry.hash }}</code></div>
      </section>
      <footer class="otw-statusbar"><span><WorkspaceIcon name="branch" /> main</span><span class="otw-added">↑ 0</span><span>暂存 {{ staged.length }} · 修改 {{ files.length - committed.length - staged.length }}</span><span class="otw-spacer"></span><small>UTF-8 · LF</small></footer>
      <div v-if="notice" class="otw-notice" role="status">{{ notice }}</div>
    </div>
  </div>
</template>
