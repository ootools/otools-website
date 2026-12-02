<script setup>
import { ref } from 'vue';
import DemoShell from './DemoShell.vue';
const { demo } = defineProps({ demo: { type: Object, required: true } });
const running = ref(false), error = ref(''), endpoint = ref(demo.kind === 'remote' ? '123 456 789' : '8080'), selected = ref(0), detail = ref('概览'), progress = ref(0), name = ref('demo-video.mp4');
const rows = ref(demo.kind === 'services' ? [{name:'Nginx', version:'1.26', port:80, active:false},{name:'MySQL', version:'8.0',port:3306,active:false},{name:'Redis',version:'7.2',port:6379,active:false}] : demo.kind === 'containers' ? [{name:'otools-web',version:'nginx:alpine',port:8080,active:false},{name:'demo-redis',version:'redis:7',port:6379,active:false}] : [{name:demo.id === 'otools-easywsl' ? 'Ubuntu-24.04' : 'Alpine microVM',version:'2 vCPU · 2 GB RAM',port:22,active:false}]);
const log = ref([]);
function run() {
  error.value = '';
  if (demo.kind === 'tunnel' && (!/^\d+$/.test(endpoint.value) || +endpoint.value < 1 || +endpoint.value > 65535)) {error.value='请输入 1–65535 的本地端口';return;}
  if (demo.kind === 'remote' && !/^\d{9}$/.test(endpoint.value.replace(/\s/g,''))) {error.value='演示设备 ID 需要 9 位数字';return;}
  if (demo.kind === 'download') {if(!name.value.trim()) {error.value='请输入示例文件名';return;} progress.value=25;running.value=true;return;}
  if (['services','containers','vm'].includes(demo.kind)) {rows.value[selected.value].active = !rows.value[selected.value].active; log.value.push(`${rows.value[selected.value].name} ${rows.value[selected.value].active ? '模拟启动完成' : '模拟停止完成'}`);return;}
  running.value=!running.value;log.value.push(running.value?'模拟会话建立':'模拟会话关闭');
}
</script>
<template>
  <DemoShell :demo="demo">
    <template v-if="demo.kind === 'tunnel'">
      <div class="otd-form-grid"><label>本地服务<input v-model="endpoint" aria-label="本地演示端口" inputmode="numeric" /></label><label>协议<select aria-label="映射协议"><option>HTTP</option></select></label></div>
      <div class="otd-toolbar"><button data-action="primary" @click="run">{{ running ? '停止演示映射' : demo.action }}</button><span>localhost → 公网入口（不实际开放）</span></div>
      <section data-region="result" class="otd-result"><div class="otd-route"><span>⌘<br />127.0.0.1:{{ endpoint }}</span><b :class="{'otd-good':running}">⟷</b><span>☁<br />{{ running ? 'demo.otools.test' : '等待连接' }}</span></div><h3>{{ running ? '运行中 · 模拟隧道' : '未启动' }}</h3><code v-if="running">https://demo.otools.test → http://localhost:{{ endpoint }}</code><p>请求数 {{ running ? 24 : 0 }} · 延迟 {{ running ? '32 ms（示例）' : '—' }}</p><pre class="otd-code">{{ log.join('\n') }}</pre></section>
    </template>
    <template v-else-if="demo.kind === 'remote'">
      <div class="otd-toolbar"><label>伙伴设备<input v-model="endpoint" aria-label="演示设备 ID" /></label><button data-action="primary" @click="run">{{ running ? '断开演示连接' : demo.action }}</button></div>
      <section data-region="result" class="otd-result"><div class="otd-remote-screen" :class="{'is-connected':running}"><div class="otd-mini-menubar">{{ demo.label }}　　{{ running ? '已连接 · 仅预置桌面' : '等待演示连接' }}</div><div v-if="running" class="otd-remote-window"><b>演示远程桌面</b><p>Documents　 Pictures　 Projects</p><button @click="detail = detail === '文件夹' ? '概览' : '文件夹'">打开演示文件夹</button><p>{{ detail === '文件夹' ? 'Projects / OTools / README.md' : '点击文件夹体验本地预置内容' }}</p></div><span v-else>▣<br />输入示例设备 ID，预览远程桌面</span></div><p>无真实画面传输、键鼠控制或设备访问。</p></section>
    </template>
    <template v-else-if="demo.kind === 'download'">
      <div class="otd-toolbar"><input v-model="name" aria-label="演示下载文件名" /><button data-action="primary" @click="run">{{ demo.action }}</button></div>
      <section data-region="result" class="otd-result"><div v-if="running" class="otd-download"><h3>{{ name }}</h3><p>{{ progress === 100 ? '模拟完成 · 未下载文件' : progress === 0 ? '已暂停' : '模拟下载中 · 12.4 MB/s（预置）' }}</p><progress :value="progress" max="100" /><div class="otd-toolbar"><button data-action="advance" :disabled="progress === 100" @click="progress = Math.min(100, progress + 25)">推进示例进度</button><button @click="progress = 0; running = false">移除任务</button></div><b>{{ progress }}%</b></div><p v-else>暂无任务 · 添加一个本地模拟任务</p></section>
    </template>
    <template v-else>
      <div class="otd-toolbar"><b>{{ demo.kind === 'containers' ? '容器列表' : demo.kind === 'services' ? '本地环境' : '发行版与虚拟机' }}</b><span class="otd-chip">模拟引擎 · 不启动系统进程</span><button data-action="primary" @click="run">{{ rows[selected].active ? '停止选中示例' : demo.action }}</button></div>
      <section data-region="result" class="otd-result"><div class="otd-metrics"><span>总计 <b>{{ rows.length }}</b></span><span>运行中 <b>{{ rows.filter(r=>r.active).length }}</b></span><span>资源占用 <b>{{ rows.some(r=>r.active) ? '128 MB' : '0 MB' }}</b><small>预置样本</small></span></div><div class="otd-manager-list"><button v-for="(row,i) in rows" :key="row.name" class="otd-list-button" :class="{'is-selected':selected===i}" @click="selected=i"><strong>{{ row.name }}</strong><span>{{ row.version }}</span><b :class="{'otd-good':row.active}">{{ row.active ? '运行中' : '已停止' }}</b></button></div><div class="otd-subtabs"><button v-for="t in ['概览','日志']" :key="t" :class="{'is-selected':detail===t}" @click="detail=t">{{ t }}</button></div><pre v-if="detail==='日志'" class="otd-code">{{ log.join('\n') || '等待模拟启动日志' }}</pre><div v-else class="otd-form-grid"><p>名称<br /><b>{{ rows[selected].name }}</b></p><p>映射端口<br /><code>{{ rows[selected].port }}</code></p><p>状态<br />{{ rows[selected].active ? '运行中 · 模拟资源' : '已停止' }}</p></div></section>
    </template>
    <p v-if="error" role="alert" class="otd-error">{{ error }}</p>
  </DemoShell>
</template>
