<script setup>
import { computed, ref } from 'vue';
import DemoShell from './DemoShell.vue';
import { toneStyle } from './tones.mjs';

const { demo } = defineProps({ demo: { type: Object, required: true } });
const style = toneStyle(demo);
const error = ref('');
const running = ref(false);
const selected = ref(0);
const detail = ref('概览');
const log = ref([]);

// Tunnel / port forwarding
const port = ref('8080');
const tunnelRun = () => {
  error.value = '';
  if (!/^\d+$/.test(port.value) || +port.value < 1 || +port.value > 65535) { error.value = '请输入 1–65535 的本地端口'; return; }
  running.value = !running.value;
  log.value = running.value ? [`已建立演示映射 ${port.value} → demo.otools.test`] : [];
};

// Remote devices
const deviceId = ref('123 456 789');
const remoteRun = () => {
  error.value = '';
  if (!/^\d{9}$/.test(deviceId.value.replace(/\s/g, ''))) { error.value = '演示设备 ID 需要 9 位数字'; return; }
  running.value = !running.value;
};

// Services / containers / VMs
const rows = ref(
  demo.kind === 'services'
    ? [{ name: 'Nginx', version: '1.26 · 系统服务', port: 80, active: false }, { name: 'PHP', version: '8.3 · 运行环境', port: 9000, active: false }, { name: 'MySQL', version: '8.0 · 数据库', port: 3306, active: false }, { name: 'Redis', version: '7.2 · 缓存', port: 6379, active: false }]
    : demo.kind === 'containers'
      ? [{ name: 'otools-web', version: 'nginx:alpine', port: 8080, active: false }, { name: 'demo-redis', version: 'redis:7', port: 6379, active: false }, { name: 'task-worker', version: 'node:20', port: 3000, active: false }]
      : demo.id === 'otools-easywsl'
        ? [{ name: 'Ubuntu-24.04', version: 'WSL2 · 4 GB 内存', port: 22, active: false }, { name: 'Debian-12', version: 'WSL2 · 2 GB 内存', port: 22, active: false }]
        : [{ name: 'Alpine microVM', version: '2 vCPU · 2 GB RAM', port: 22, active: false }, { name: 'Ubuntu Demo VM', version: '4 vCPU · 4 GB RAM', port: 22, active: false }],
);
const current = computed(() => rows.value[selected.value] ?? rows.value[0]);
const managerRun = () => {
  const row = rows.value[selected.value];
  row.active = !row.active;
  running.value = rows.value.some((item) => item.active);
  log.value = [`${row.name} ${row.active ? '模拟启动完成' : '模拟停止完成'}`];
};

// Downloads
const name = ref('demo-video.mp4');
const progress = ref(0);
const downloadRun = () => {
  error.value = '';
  if (!name.value.trim()) { error.value = '请输入示例文件名'; return; }
  progress.value = 25;
  running.value = true;
};

const run = () => ({ tunnel: tunnelRun, remote: remoteRun, download: downloadRun }[demo.kind] ?? managerRun)();
const title = computed(() => demo.kind === 'containers' ? '容器' : demo.kind === 'services' ? '服务' : '虚拟机');
</script>

<template>
  <DemoShell :demo="demo">
    <div class="otr-app" :style="style">
      <!-- CFTunnel / Ngork: brandbar, stats and tunnel cards -->
      <template v-if="demo.kind === 'tunnel'">
        <header class="otr-topbar">
          <div class="otr-brand"><span class="otr-brand-mark">{{ demo.id === 'otools-cftunnel' ? 'C' : 'N' }}</span><span>{{ demo.label }}<small>{{ demo.id === 'otools-cftunnel' ? 'Cloudflare Tunnel' : 'Ngork Tunnel' }}</small></span></div>
          <span class="otr-spacer"></span><span class="otr-tag">账户：demo@example.com</span><button class="otr-btn-sm">文档</button><button class="otr-btn-sm">设置</button>
        </header>
        <div class="otr-scroll" data-region="result">
          <div class="otr-metrics"><div class="otr-metric"><small>隧道</small><b>2</b></div><div class="otr-metric"><small>运行中</small><b :class="running ? 'otr-good' : ''">{{ running ? 1 : 0 }}</b></div><div class="otr-metric"><small>请求数</small><b>{{ running ? 24 : 0 }}</b></div><div class="otr-metric"><small>延迟</small><b>{{ running ? '32 ms' : '—' }}</b></div></div>
          <div class="otr-card" style="margin-top:9px"><div class="otr-card-head"><strong>快速开始</strong><span class="otr-muted">本地端口 → 公共主机名（不实际开放）</span></div><div class="otr-subbar" style="border:0;padding:0"><span class="otr-muted">本地服务</span><input v-model="port" class="otr-field" aria-label="本地演示端口" inputmode="numeric" /><button type="button" data-action="primary" @click="tunnelRun">{{ running ? '停止演示隧道' : demo.action }}</button></div><div class="otr-subbar" style="border:0;padding:4px 0 0"><span class="otr-muted">localhost:{{ port }}</span><span class="otr-accent">⟷</span><span class="otr-tag">{{ running ? 'https://demo.otools.test' : '等待连接' }}</span></div></div>
          <div class="otr-card" style="margin-top:9px"><div class="otr-card-head"><strong>隧道列表</strong><span class="otr-tag">预置示例</span></div><div class="otr-list"><div class="otr-card"><div class="otr-card-head"><strong>demo-tunnel</strong><span class="otr-tag" :class="running ? 'is-good' : ''">{{ running ? '运行中' : '未启动' }}</span></div><div class="otr-muted">https://demo.otools.test → http://localhost:{{ port }} · 延迟 {{ running ? '32 ms' : '—' }}</div></div><div class="otr-card"><div class="otr-card-head"><strong>backup-tunnel</strong><span class="otr-tag">已停止</span></div><div class="otr-muted">https://backup.otools.test → http://localhost:3000</div></div></div></div>
        </div>
        <footer class="otr-statusbar"><span>{{ log.join(' · ') || '隧道只在网页中模拟，不开放公网入口' }}</span><span class="otr-spacer"></span><span>网页演示</span></footer>
      </template>

      <!-- RemoteCtrl: control column + remote preview -->
      <template v-else-if="demo.kind === 'remote' && demo.id === 'otools-remotecrl'">
        <header class="otr-topbar"><div class="otr-brand"><span class="otr-brand-mark">R</span><span>{{ demo.label }}<small>Remote Control</small></span></div><span class="otr-spacer"></span><span class="otr-tag">中转服务器 · 示例</span><button type="button" data-action="primary" @click="remoteRun">{{ running ? '断开演示连接' : demo.action }}</button></header>
        <div class="otr-body">
          <aside class="otr-rail otr-rail-wide">
            <div class="otr-card"><div class="otr-card-title">本机（受控端）</div><div class="otr-muted" style="margin-top:6px">连接码</div><div class="otr-mono" style="font-size:1.25em;letter-spacing:.08em">482 916 530</div><div class="otr-muted">临时密码 8F2K9Q</div></div>
            <div class="otr-card" style="margin-top:8px"><div class="otr-card-title">等待连接</div><div class="otr-muted">允许受控 · 需要确认</div><div class="otr-tag" :class="running ? 'is-good' : ''" style="margin-top:6px">{{ running ? '已连接' : '等待中' }}</div></div>
            <div class="otr-metrics" style="margin-top:8px;grid-template-columns:repeat(2,1fr)"><div class="otr-metric"><small>延迟</small><b>{{ running ? '36 ms' : '—' }}</b></div><div class="otr-metric"><small>会话</small><b>{{ running ? 1 : 0 }}</b></div></div>
          </aside>
          <div class="otr-main">
            <div class="otr-subbar"><strong>远程画面预览</strong><span class="otr-spacer"></span><span class="otr-tag">{{ running ? '演示桌面 · 已连接' : '等待演示连接' }}</span></div>
            <div class="otr-canvas-stage" data-region="result">
              <div v-if="!running" class="otr-empty"><div class="otr-empty-mark">▣</div><p>输入伙伴设备码，预览远程桌面</p></div>
              <div v-else style="width:min(100%,420px);border:1px solid var(--otr-line);border-radius:8px;overflow:hidden;background:#eef2f8;color:#1f2937"><div style="padding:6px 9px;background:#dfe7f2;font-size:.9em">演示远程桌面 · 已连接</div><div style="padding:18px">Documents　 Pictures　 Projects<br /><br />🗀 Projects / OTools / README.md</div></div>
            </div>
            <div class="otr-subbar"><input v-model="deviceId" class="otr-field" aria-label="演示设备 ID" /><button type="button" @click="remoteRun">校验设备码</button></div>
          </div>
        </div>
      </template>

      <!-- Remote: sidebar device manager -->
      <template v-else-if="demo.kind === 'remote'">
        <div class="otr-body">
          <aside class="otr-rail">
            <div class="otr-brand"><span class="otr-brand-mark">R</span><span>{{ demo.label }}</span></div>
            <div class="otr-list" style="margin-top:10px"><button type="button" class="otr-list-row is-selected">我的设备</button><button type="button" class="otr-list-row">共享访问</button><button type="button" class="otr-list-row">安全令牌</button><button type="button" class="otr-list-row">关于</button></div>
            <div style="margin-top:auto;padding:6px" class="otr-muted">在线设备 1 · 网页演示</div>
          </aside>
          <div class="otr-main">
            <div class="otr-topbar"><strong>我的设备</strong><span class="otr-spacer"></span><span class="otr-tag">局域网 · 示例</span></div>
            <div class="otr-scroll" data-region="result">
              <div class="otr-metrics"><div class="otr-metric"><small>设备</small><b>1</b></div><div class="otr-metric"><small>在线</small><b class="otr-good">1</b></div><div class="otr-metric"><small>共享</small><b>{{ running ? 1 : 0 }}</b></div></div>
              <div class="otr-card" style="margin-top:9px"><div class="otr-card-head"><div class="otr-card-title"><span class="otr-avatar">D</span><span>Desktop-01<small>123 456 789</small></span></div><span class="otr-tag" :class="running ? 'is-good' : ''">{{ running ? '已连接' : '在线' }}</span></div><div class="otr-muted">macOS · 192.168.1.24 · 延迟 {{ running ? '28 ms' : '—' }}</div><button type="button" data-action="primary" style="margin-top:8px" @click="remoteRun">{{ running ? '断开演示连接' : demo.action }}</button></div>
              <div class="otr-card" style="margin-top:9px"><div class="otr-card-title">共享访问</div><div class="otr-muted" style="margin-top:5px">输入伙伴设备 ID 建立演示会话；无真实画面传输。</div><input v-model="deviceId" class="otr-field" aria-label="演示设备 ID" style="margin-top:7px;width:100%" /></div>
            </div>
          </div>
        </div>
      </template>

      <!-- Download manager -->
      <template v-else-if="demo.kind === 'download'">
        <div class="otr-body">
          <aside class="otr-rail"><div class="otr-card-head"><strong>下载器</strong></div><button type="button" class="otr-list-row is-selected">全部任务</button><button type="button" class="otr-list-row">下载中</button><button type="button" class="otr-list-row">已完成</button><button type="button" class="otr-list-row">视频解析</button></aside>
          <div class="otr-main">
            <div class="otr-subbar"><strong>新建任务</strong><input v-model="name" class="otr-field" aria-label="演示下载文件名" /><button type="button" data-action="primary" @click="downloadRun">{{ demo.action }}</button></div>
            <div class="otr-scroll" data-region="result">
              <div v-if="!running" class="otr-empty"><div class="otr-empty-mark">↓</div><p>暂无任务 · 添加一个本地模拟下载</p></div>
              <div v-else class="otr-card"><div class="otr-card-head"><strong>{{ name }}</strong><span class="otr-tag is-accent">{{ progress }}%</span></div><div class="otr-muted">{{ progress === 100 ? '模拟完成 · 未下载文件' : '模拟下载中 · 12.4 MB/s（预置）' }}</div><div class="otr-progress" style="margin-top:8px"><i :style="{ width: progress + '%' }"></i></div><div class="otr-bar" style="margin-top:8px"><button type="button" :disabled="progress === 100" @click="progress = Math.min(100, progress + 25)">推进示例进度</button><button type="button" @click="progress = 0; running = false">移除任务</button></div></div>
            </div>
          </div>
        </div>
      </template>

      <!-- Service / container / VM manager -->
      <template v-else>
        <header class="otr-topbar"><div class="otr-brand"><span class="otr-brand-mark">{{ demo.kind === 'containers' ? 'C' : demo.kind === 'services' ? 'E' : 'V' }}</span><span>{{ demo.label }}</span></div><span class="otr-spacer"></span><span class="otr-tag">{{ title }}管理 · 网页演示</span><button type="button" data-action="primary" @click="managerRun">{{ current.active ? '停止选中示例' : demo.action }}</button></header>
        <div class="otr-body">
          <aside class="otr-rail otr-rail-wide">
            <div class="otr-card-head"><strong>{{ title }}列表</strong><span class="otr-tag">{{ rows.length }}</span></div>
            <div class="otr-list">
              <button v-for="(row, index) in rows" :key="row.name" type="button" class="otr-list-row" :class="{ 'is-selected': selected === index }" @click="selected = index"><i class="otr-dot" :class="{ on: row.active }"></i><span class="otr-list-main"><b>{{ row.name }}</b><small>{{ row.version }}</small></span><span class="otr-tag" :class="row.active ? 'is-good' : ''">{{ row.active ? '运行中' : '已停止' }}</span></button>
            </div>
            <div style="margin-top:auto;padding:6px" class="otr-muted">不启动系统进程或容器引擎</div>
          </aside>
          <div class="otr-main">
            <div class="otr-subbar"><strong>{{ current.name }}</strong><span class="otr-tag">{{ current.version }}</span><span class="otr-spacer"></span><span class="otr-muted">端口 {{ current.port }}</span></div>
            <div class="otr-scroll" data-region="result">
              <div class="otr-metrics"><div class="otr-metric"><small>总计</small><b>{{ rows.length }}</b></div><div class="otr-metric"><small>运行中</small><b class="otr-good">{{ rows.filter((r) => r.active).length }}</b></div><div class="otr-metric"><small>资源占用</small><b>{{ running ? '128 MB' : '0 MB' }}</b></div></div>
              <div class="otr-card" style="margin-top:9px"><div class="otr-card-head"><strong>状态</strong><span class="otr-tag" :class="current.active ? 'is-good' : ''">{{ current.active ? '运行中 · 模拟资源' : '已停止' }}</span></div><div class="otr-muted">点击左侧列表选择，使用顶部按钮启动或停止示例。</div></div>
              <div class="otr-card" style="margin-top:9px"><div class="otr-tabs"><button v-for="item in ['概览', '日志']" :key="item" type="button" :class="{ 'is-on': detail === item }" @click="detail = item">{{ item }}</button></div><pre v-if="detail === '日志'" class="otr-code" style="margin-top:8px">{{ log.join('\n') || '等待模拟启动日志' }}</pre><div v-else class="otr-grid otr-cols-2" style="margin-top:8px"><div class="otr-tag">名称：{{ current.name }}</div><div class="otr-tag">映射端口：{{ current.port }}</div><div class="otr-tag">状态：{{ current.active ? '运行中' : '已停止' }}</div><div class="otr-tag">样本：本地预置</div></div></div>
            </div>
          </div>
        </div>
      </template>
      <p v-if="error" role="alert" class="otr-error" style="margin:0 9px 7px">{{ error }}</p>
    </div>
  </DemoShell>
</template>
