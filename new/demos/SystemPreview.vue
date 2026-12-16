<script setup>
import { computed, ref } from 'vue';
import DemoShell from './DemoShell.vue';
import { toneStyle } from './tones.mjs';

const { demo } = defineProps({ demo: { type: Object, required: true } });
const style = toneStyle(demo);
const error = ref('');
const ready = ref(false);

// Disk helper
const cacheRows = [
  { id: 1, category: 'Xcode', name: 'iOS DeviceSupport', note: 'Xcode 模拟设备镜像', size: '4.1 GB', files: '128', path: '~/Library/Developer/Xcode/iOS DeviceSupport', state: '存在', level: '谨慎' },
  { id: 2, category: '构建产物', name: 'node_modules', note: '前端依赖缓存', size: '2.3 GB', files: '18,420', path: '~/Projects/otools/node_modules', state: '存在', level: '推荐' },
  { id: 3, category: '应用缓存', name: 'Caches', note: '应用运行时缓存', size: '1.8 GB', files: '342', path: '~/Library/Caches', state: '存在', level: '推荐' },
  { id: 4, category: '包管理', name: 'pnpm store', note: '本地包仓库', size: '1.1 GB', files: '2,418', path: '~/Library/pnpm/store', state: '存在', level: '推荐' },
  { id: 5, category: '临时文件', name: 'Temp', note: '系统临时目录', size: '648 MB', files: '96', path: '/private/var/folders', state: '存在', level: '谨慎' },
];
const selectedPaths = ref([]);
const keyword = ref('');
const visibleCacheRows = computed(() => cacheRows.filter((row) => `${row.category} ${row.name} ${row.path}`.toLowerCase().includes(keyword.value.trim().toLowerCase())));
const diskRun = () => {
  ready.value = true;
  selectedPaths.value = [];
  keyword.value = '';
};
const togglePath = (id) => { selectedPaths.value = selectedPaths.value.includes(id) ? selectedPaths.value.filter((item) => item !== id) : [...selectedPaths.value, id]; };
const cleanSelected = () => { cacheRows.splice(0, cacheRows.length, ...cacheRows.filter((row) => !selectedPaths.value.includes(row.id))); selectedPaths.value = []; };

// Mac helper
const reversed = ref(false);
const macRun = () => { reversed.value = !reversed.value; ready.value = true; };

// OS helper
const startup = ref([{ name: 'OTools', enabled: true }, { name: 'Demo Helper', enabled: true }, { name: 'Update Agent', enabled: false }]);
const osRun = () => { ready.value = true; };

// Bookmarks
const bookmarks = ref([{ name: 'OTools 文档', url: 'docs.otools.test', category: '开发文档' }]);
const bookmark = ref('Vue 文档');
const bookmarkRun = () => {
  error.value = '';
  if (!bookmark.value.trim()) { error.value = '书签名称不能为空'; return; }
  bookmarks.value = [...bookmarks.value, { name: bookmark.value.trim(), url: 'vue.demo.invalid', category: '开发文档' }];
  ready.value = true;
};

// Settings
const theme = ref('深色');
const saved = ref('');
const saveRun = () => {
  saved.value = `已保存 · ${theme.value} · 仅当前演示实例`;
  ready.value = true;
};

const run = () => ({ disk: () => { ready.value = true; }, ports: () => { ready.value = true; }, mac: () => { reversed.value = !reversed.value; ready.value = true; }, os: () => { ready.value = true; }, bookmarks: () => { if (!bookmark.value.trim()) { error.value = '书签名称不能为空'; return; } bookmarks.value.push({ name: bookmark.value.trim(), url: 'vue.demo.invalid' }); ready.value = true; }, settings: saveRun }[demo.kind] ?? (() => {}))();
</script>

<template>
  <DemoShell :demo="demo">
    <div class="otr-app" :style="style">
      <!-- Disk helper: header + summary + filter panel + table -->
      <template v-if="demo.kind === 'disk'">
        <div style="display:flex;flex-direction:column;gap:8px;padding:10px;min-height:0;flex:1;overflow:auto" data-region="result">
          <header class="otr-card" style="padding:10px 12px">
            <div class="otr-card-head" style="margin:0">
              <div><h2 class="otr-title">{{ demo.label }}</h2><p class="otr-subtitle">检测常见大体积缓存与开发环境占用，支持一键清理（含 Xcode iOS DeviceSupport 镜像）。</p></div>
              <div class="otr-bar"><button type="button" data-action="primary" @click="ready = true">{{ ready ? '重新扫描' : demo.action }}</button><button type="button" class="otr-btn-danger" :disabled="!ready || !selectedPaths.length" @click="cleanSelected">清理选中 ({{ selectedPaths.length }})</button></div>
            </div>
            <div class="otr-bar" style="margin-top:9px;flex-wrap:wrap"><span class="otr-tag">系统: macOS</span><span class="otr-tag is-good">总占用: {{ ready ? '8.6 GB' : '0 B' }}</span><span class="otr-tag is-warn">存在目录: {{ ready ? 5 : 0 }}</span><span class="otr-tag">上次扫描: {{ ready ? '今天 10:09' : '-' }}</span></div>
          </header>
          <div class="otr-card" style="display:grid;grid-template-columns:minmax(0,1fr) 170px auto auto;gap:8px;align-items:center;padding:10px 12px">
            <input v-model="keyword" class="otr-field" aria-label="磁盘缓存关键字过滤" placeholder="按条目、分类、路径关键字过滤，例如 iOS、xcode、pnpm" />
            <select class="otr-field" aria-label="分类筛选"><option>全部分类</option><option>Xcode</option><option>应用缓存</option><option>构建产物</option></select>
            <label class="otr-bar"><input type="checkbox" checked aria-label="仅看存在目录" />仅看存在目录</label>
            <label class="otr-bar"><input type="checkbox" aria-label="仅看大于 1GB" />仅看大于 1GB</label>
          </div>
          <div class="otr-card" style="flex:1;min-height:0;padding:0;overflow:auto">
            <div class="otr-subbar"><strong>{{ ready ? '缓存扫描完成' : '尚未扫描' }}</strong><span class="otr-spacer"></span><span class="otr-muted">{{ ready ? '5 项 · 8.6 GB · 示例目录' : '不读取本机目录' }}</span></div>
            <table class="otr-table"><thead><tr><th></th><th>分类</th><th>条目</th><th>占用</th><th>文件数</th><th>路径</th><th>状态</th><th>操作</th></tr></thead><tbody>
              <tr v-if="!ready"><td colspan="8" class="otr-empty">尚未扫描 · 不读取本机目录</td></tr>
              <tr v-for="row in visibleCacheRows" v-else :key="row.id"><td><input type="checkbox" :checked="selectedPaths.includes(row.id)" :aria-label="'选择' + row.name" @change="togglePath(row.id)" /></td><td>{{ row.category }}</td><td><b>{{ row.name }}</b><div class="otr-muted">{{ row.note }}</div><span class="otr-tag" :class="row.level === '谨慎' ? 'is-warn' : 'is-good'">{{ row.level }}</span></td><td>{{ row.size }}</td><td>{{ row.files }}</td><td class="otr-mono">{{ row.path }}</td><td><span class="otr-tag is-good">{{ row.state }}</span></td><td><button class="otr-btn-sm">打开</button> <button class="otr-btn-sm otr-btn-danger">清理</button></td></tr>
            </tbody></table>
          </div>
        </div>
      </template>

      <!-- PortKill -->
      <template v-else-if="demo.kind === 'ports'">
        <div class="otr-app" style="padding:12px;gap:10px">
          <div class="otr-card"><div class="otr-card-head" style="margin:0"><div><h2 class="otr-title">{{ demo.label }}</h2><p class="otr-subtitle">查看本机 TCP/UDP 监听端口与进程，支持按条件过滤与模拟结束进程。</p></div><button type="button" data-action="primary" @click="ready = true">{{ ready ? '重新扫描' : demo.action }}</button></div><div class="otr-bar" style="margin-top:9px"><span class="otr-tag is-good">监听中 {{ ready ? 9 : 0 }}</span><span class="otr-tag">进程 {{ ready ? 7 : 0 }}</span><span class="otr-tag">上次扫描 {{ ready ? '今天 10:09' : '-' }}</span></div></div>
          <div class="otr-card"><div class="otr-bar"><strong>快速预设</strong><button v-for="p in ['3000','5173','8080','3306','6379']" :key="p" type="button" class="otr-btn-sm">{{ p }}</button><span class="otr-spacer"></span><input class="otr-field" placeholder="端口 / 进程 / PID" aria-label="过滤演示端口" /></div></div>
          <div class="otr-card" data-region="result" style="flex:1;min-height:0;overflow:auto;padding:0">
            <div class="otr-subbar"><strong>监听端口</strong><span class="otr-spacer"></span><span class="otr-muted">{{ ready ? '缓存扫描完成 · 9 个端口' : '尚未扫描 · 不访问系统进程' }}</span></div>
            <table class="otr-table"><thead><tr><th>端口</th><th>协议</th><th>进程</th><th>PID</th><th>地址</th><th>状态</th><th>操作</th></tr></thead><tbody><tr v-if="!ready"><td colspan="7" class="otr-empty">点击「扫描演示端口」查看预置样本</td></tr><tr v-for="row in [{ port: 5173, proc: 'vite (示例)', pid: 24108, addr: '127.0.0.1' }, { port: 3306, proc: 'mysql (示例)', pid: 8842, addr: '0.0.0.0' }, { port: 6379, proc: 'redis (示例)', pid: 6120, addr: '127.0.0.1' }]" :key="row.port"><td><b>{{ row.port }}</b></td><td>TCP</td><td>{{ row.proc }}</td><td>{{ row.pid }}</td><td class="otr-mono">{{ row.addr }}</td><td><span class="otr-tag is-good">监听中</span></td><td><button class="otr-btn-sm otr-btn-danger">模拟终止</button></td></tr></tbody></table>
          </div>
        </div>
      </template>

      <!-- Mac helper -->
      <template v-else-if="demo.kind === 'mac'">
        <header class="otr-topbar"><span class="otr-bar"><i style="color:#ff5f57">●</i><i style="color:#febc2e">●</i><i style="color:#28c840">●</i></span><strong>{{ demo.label }}</strong><span class="otr-spacer"></span><span class="otr-tag">macOS · 网页演示</span></header>
        <div class="otr-body">
          <aside class="otr-rail"><div class="otr-card-head"><strong>Mac 助手</strong></div><button v-for="item in ['概览','滚轮','显示器','电源','登录项']" :key="item" type="button" class="otr-list-row" :class="{ 'is-selected': item === '滚轮' }">{{ item }}</button></aside>
          <div class="otr-main"><div class="otr-topbar"><strong>滚轮与触控板</strong><span class="otr-spacer"></span><button type="button" data-action="primary" @click="ready = !ready">{{ ready ? '恢复默认方向' : demo.action }}</button></div>
            <div class="otr-scroll" data-region="result"><div class="otr-card"><div class="otr-card-title">鼠标滚轮方向</div><div class="otr-muted" style="margin:6px 0">{{ ready ? '已反转 · 模拟自然滚动' : '默认方向' }}</div><button type="button" role="switch" :aria-checked="ready" @click="ready = !ready">{{ ready ? '已反转' : '默认' }}</button></div>
              <div class="otr-card" style="margin-top:9px;display:grid;place-items:center;min-height:120px"><span style="font-size:2.2em">↕<b class="otr-accent" :style="{ display: 'inline-block', transform: ready ? 'rotate(180deg)' : 'none' }">↓</b></span></div>
              <p class="otr-muted">只改变此处的方向示意，不修改 macOS 偏好设置。</p></div>
          </div>
        </div>
      </template>

      <!-- OS helper -->
      <template v-else-if="demo.kind === 'os'">
        <header class="otr-topbar"><div class="otr-brand"><span class="otr-brand-mark">O</span><span>{{ demo.label }}<small>SYSTEM CARE</small></span></div><span class="otr-breadcrumb otr-muted">工作台 / 启动项</span><span class="otr-spacer"></span><button type="button" data-action="primary" @click="ready = true">{{ demo.action }}</button></header>
        <div class="otr-body">
          <aside class="otr-rail"><div class="otr-list"><button v-for="item in ['系统加速','垃圾清理','启动项','软件管理','状态栏']" :key="item" type="button" class="otr-list-row" :class="{ 'is-selected': item === '启动项' }">{{ item }}</button></div><div class="otr-card" style="margin-top:12px"><div class="otr-card-title">系统评分</div><div style="font-size:1.8em;color:var(--otr-accent)">92</div><div class="otr-muted">状态良好</div></div></aside>
          <div class="otr-main"><div class="otr-subbar"><strong>启动项管理</strong><span class="otr-spacer"></span><span class="otr-tag">{{ ready ? '巡检完成 · 3 项' : '待巡检' }}</span></div>
            <div class="otr-scroll" data-region="result"><p v-if="ready" class="otr-accent" style="margin-top:0">巡检完成 · 3 个示例启动项</p><div v-for="item in ['OTools','Demo Helper','Update Agent']" :key="item" class="otr-card" style="margin-bottom:8px"><div class="otr-card-head"><strong>{{ item }}</strong><span class="otr-tag is-good">{{ ready ? '已启用' : '示例应用' }}</span></div><div class="otr-muted">示例应用 · 用户登录时启动</div></div><p class="otr-muted">开关仅作用于网页样本。</p></div>
          </div>
        </div>
      </template>

      <!-- Bookmark manager -->
      <template v-else-if="demo.kind === 'bookmarks'">
        <header class="otr-topbar"><div class="otr-brand"><span class="otr-brand-mark">N</span><span>{{ demo.label }}</span></div><span class="otr-spacer"></span><button type="button">导入浏览器书签</button><button type="button" data-action="primary" @click="ready = true">{{ demo.action }}</button></header>
        <div class="otr-scroll otr-bar" style="flex-wrap:wrap"><span class="otr-tag">全部书签 4</span><span class="otr-tag">开发文档 2</span><span class="otr-tag">设计灵感 1</span><span class="otr-tag">最近添加 {{ ready ? 2 : 1 }}</span></div>
        <div class="otr-body">
          <aside class="otr-rail"><div class="otr-card-head"><strong>分类</strong></div><button v-for="item in demo.navigation" :key="item" type="button" class="otr-list-row" :class="{ 'is-selected': item === demo.navigation[0] }">{{ item }}</button></aside>
          <div class="otr-main"><div class="otr-subbar"><strong>全部书签</strong><span class="otr-spacer"></span><span class="otr-muted">本地示例 · 不可跳转</span></div>
            <div class="otr-scroll otr-grid otr-cols-2" data-region="result"><div class="otr-card"><div class="otr-card-title">◇ OTools 文档</div><div class="otr-muted">docs.otools.test</div></div><div class="otr-card"><div class="otr-card-title">◇ Vue 文档</div><div class="otr-muted">vue.demo.invalid</div></div><div v-if="ready" class="otr-card"><div class="otr-card-title">◇ Vue 文档</div><div class="otr-muted">vue.demo.invalid · 最近添加</div></div><div v-if="ready" class="otr-card"><div class="otr-card-title">◇ MDN Web Docs</div><div class="otr-muted">mdn.demo.invalid</div></div></div>
          </div>
        </div>
      </template>

      <!-- Host settings -->
      <template v-else>
        <header class="otr-topbar"><div class="otr-brand"><span class="otr-brand-mark">⚙</span><span>{{ demo.label }}<small>Preferences</small></span></div><span class="otr-spacer"></span><button type="button" data-action="primary" @click="ready = true">{{ demo.action }}</button></header>
        <div class="otr-body">
          <aside class="otr-rail"><button v-for="item in demo.navigation" :key="item" type="button" class="otr-list-row" :class="{ 'is-selected': item === '外观' }">{{ item }}</button></aside>
          <div class="otr-main"><div class="otr-subbar"><strong>外观与启动</strong><span class="otr-spacer"></span><span class="otr-tag">仅影响当前演示实例</span></div>
            <div class="otr-scroll" data-region="result"><div class="otr-card"><div class="otr-card-title">演示外观</div><select class="otr-field" aria-label="演示外观" style="margin-top:7px"><option>深色</option><option>浅色</option><option>跟随系统</option></select></div><div class="otr-card" style="margin-top:9px"><div class="otr-card-title">Panel 预览</div><div class="otr-muted" style="margin-top:6px">搜索插件、指令与工作流　⌘ K</div></div><p class="otr-muted" style="margin-top:8px">{{ ready ? '已保存 · 仅当前演示实例' : '设置只影响下方预览，不改变网站或系统主题' }}</p></div>
          </div>
        </div>
      </template>
      <p v-if="error" role="alert" class="otr-error" style="margin:0 9px 7px">{{ error }}</p>
    </div>
  </DemoShell>
</template>
