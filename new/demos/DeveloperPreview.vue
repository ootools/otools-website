<script setup>
import { computed, ref } from 'vue';
import DemoShell from './DemoShell.vue';
const { demo } = defineProps({ demo: { type: Object, required: true } });
const ready = ref(false), error = ref(''), address = ref(demo.kind === 'ftp' ? 'sftp://demo.example:22' : demo.kind === 'mqtt' ? 'mqtt://demo.example:1883' : demo.kind === 'certificate' ? 'demo.otools.test' : 'https://api.otools.test/plugins');
const method = ref('GET'), payload = ref('{"message":"hello"}'), command = ref('pwd'), topic = ref('otools/demo'), tab = ref('响应体');
const terminal = ref(['OTools 网页终端 · 仅支持 pwd / ls / whoami / help / clear，不执行系统命令。']);
const response = ref(''), messages = ref([]), path = ref('/'), transferred = ref([]), chosen = ref(0);
const manifest = ref('{"packid":"demo-plugin","entry":"dist/index.html","version":"0.1.0"}');
const packets = [{ method: 'GET', url: '/api/plugins', status: 200, size: '2.4 KB', body: '{"plugins":["git","dbm"],"demo":true}' }, { method: 'POST', url: '/api/events', status: 201, size: '148 B', body: '{"accepted":true,"demo":true}' }];
const filtered = computed(() => packets.filter(p => p.url.toLowerCase().includes(filter.value.toLowerCase())));
const filter = ref('');
function run() {
  error.value = '';
  if (demo.kind === 'terminal') {
    const cmd = command.value.trim();
    const answers = { pwd: '/home/otools-demo', ls: 'README.md  plugins/  package.json', whoami: 'otools-demo', help: 'pwd · ls · whoami · clear · help（网页模拟，无系统执行）' };
    if (cmd === 'clear') terminal.value = []; else terminal.value.push('$ ' + cmd, answers[cmd] ?? '仅支持演示命令：pwd / ls / whoami / clear / help');
    command.value = ''; ready.value = true; return;
  }
  if (demo.kind === 'developer') {
    try { const data = JSON.parse(manifest.value); if (!data.packid || !data.entry || !/^\d+\.\d+\.\d+$/.test(data.version ?? '')) throw Error('需要 packid、entry 和语义版本号 version'); response.value = `校验通过 · ${data.packid}\n入口：${data.entry}\n版本：${data.version}\n仅校验示例，未加载插件`; ready.value = true; }
    catch (e) { error.value = 'Manifest 无效：' + e.message; } return;
  }
  if (demo.kind === 'certificate') {
    if (!/^(?:[a-z0-9-]+\.)+[a-z]{2,}$/i.test(address.value.trim())) { error.value = '请输入有效域名，例如 demo.otools.test'; return; }
    response.value = `CN=${address.value.trim()}\nIssuer: OTools DEMO CA\nSerial: DEMO-0001\n有效期：90 天（示例）\n不可用于真实 TLS`; ready.value = true; return;
  }
  if (['request', 'mqtt', 'ftp'].includes(demo.kind)) {
    try { const url = new URL(address.value); if (!({request:['http:', 'https:'], mqtt:['mqtt:', 'mqtts:'], ftp:['ftp:', 'sftp:', 'ftps:']}[demo.kind]).includes(url.protocol) || !url.hostname) throw Error(); }
    catch { error.value = '请输入有效的演示连接地址'; return; }
  }
  if (demo.kind === 'request') {
    if (method.value !== 'GET') { try { JSON.parse(payload.value); } catch { error.value = '请求体必须是有效 JSON'; return; } }
    response.value = JSON.stringify({ demo: true, method: method.value, path: new URL(address.value).pathname, plugins: [{ id: 'otools-git', enabled: true }, { id: 'otools-dbm', enabled: true }] }, null, 2);
  }
  ready.value = !ready.value || demo.kind === 'request' || demo.kind === 'capture';
}
function publish() {
  if (!topic.value.trim() || !payload.value.trim()) { error.value = '主题和消息不能为空'; return; }
  error.value = ''; messages.value.push({ topic: topic.value, body: payload.value });
}
function transfer(name) { transferred.value.push(name); }
</script>
<template>
  <DemoShell :demo="demo">
    <template v-if="demo.kind === 'request'">
      <div class="otd-toolbar"><select v-model="method" aria-label="HTTP 方法"><option>GET</option><option>POST</option><option>PUT</option></select><input v-model="address" aria-label="演示请求地址" /><button data-action="primary" class="otd-primary" @click="run">{{ demo.action }}</button></div>
      <div class="otd-subtabs"><button v-for="name in ['响应体','请求头','请求体']" :key="name" :aria-pressed="tab === name" @click="tab = name">{{ name }}</button></div>
      <textarea v-if="tab === '请求体'" v-model="payload" aria-label="演示 JSON 请求体" class="otd-code" rows="4"></textarea>
      <pre v-else-if="tab === '请求头'" class="otd-code">Accept: application/json
Content-Type: application/json
X-OTools-Demo: true</pre>
      <section data-region="result" class="otd-result"><div class="otd-result-title"><b class="otd-good">{{ ready ? '200 OK' : '等待演示请求' }}</b><span>{{ ready ? '18 ms · 示例响应' : '未发起任何网络请求' }}</span></div><pre class="otd-code">{{ response || '// 点击发送，查看示例响应' }}</pre></section>
    </template>
    <template v-else-if="demo.kind === 'terminal'">
      <div class="otd-toolbar"><span class="otd-dot"></span>本地演示会话 <span class="otd-chip">zsh · 模拟</span></div>
      <section data-region="result" class="otd-terminal"><pre>{{ terminal.join('\n') }}</pre><form @submit.prevent="run"><label>demo % <input v-model="command" aria-label="演示终端命令" autocomplete="off" spellcheck="false" /></label><button data-action="primary" type="button" @click="run">{{ demo.action }}</button></form></section>
    </template>
    <template v-else-if="demo.kind === 'mqtt'">
      <div class="otd-toolbar"><input v-model="address" aria-label="演示 Broker 地址" /><button data-action="primary" :aria-pressed="ready" @click="run">{{ ready ? '断开演示连接' : demo.action }}</button></div>
      <div class="otd-form-grid"><label>订阅 / 发布主题<input v-model="topic" aria-label="演示 MQTT 主题" /></label><label>QoS<select aria-label="演示 MQTT QoS"><option>0</option><option>1</option><option>2</option></select></label></div>
      <textarea v-model="payload" aria-label="演示 MQTT 消息" class="otd-code" rows="3"></textarea><button data-action="publish" :disabled="!ready" @click="publish">发布演示消息</button>
      <section data-region="result" class="otd-result"><b :class="ready ? 'otd-good' : ''">{{ ready ? 'CONNECTED · 演示 Broker' : 'DISCONNECTED' }}</b><div v-for="(m,i) in messages" :key="i" class="otd-log"><code>{{ m.topic }}</code><pre>{{ m.body }}</pre></div></section>
    </template>
    <template v-else-if="demo.kind === 'capture'">
      <div class="otd-toolbar"><button data-action="primary" @click="run">{{ demo.action }}</button><input v-model="filter" aria-label="过滤演示抓包请求" placeholder="过滤路径…" /><span class="otd-chip">HTTPS · 示例证书</span></div>
      <section data-region="result" class="otd-result"><div v-if="ready" class="otd-split"><div><button v-for="(p,i) in filtered" :key="p.url" class="otd-list-button" @click="chosen = packets.indexOf(p)">{{ p.method }} {{ p.url }} <b class="otd-good">{{ p.status }}</b></button><p v-if="!filtered.length">没有匹配请求</p></div><pre class="otd-code">{{ packets[chosen].body }}</pre></div><p v-else>开始后显示预置 HTTPS 会话，不安装证书或系统代理。</p></section>
    </template>
    <template v-else-if="demo.kind === 'ftp'">
      <div class="otd-toolbar"><input v-model="address" aria-label="演示文件站点" /><button data-action="primary" @click="run">{{ ready ? '断开演示站点' : demo.action }}</button></div>
      <section data-region="result" class="otd-result"><div v-if="ready"><div class="otd-toolbar"><button @click="path = '/'">根目录</button><code>{{ path }}</code></div><div class="otd-split"><div><b>本地示例 /Projects</b><div class="otd-file">▤ README.md</div><div class="otd-file">▤ logo.svg</div></div><div><b>远端示例</b><button class="otd-list-button" @click="path = '/public_html'">📁 public_html</button><button class="otd-list-button" @click="transfer('index.html')">▤ {{ path === '/' ? 'welcome.txt' : 'index.html' }}　↓ 模拟下载</button></div></div><div class="otd-log" v-for="(file,i) in transferred" :key="i">{{ file }} · 模拟传输完成，未写入磁盘</div></div><p v-else>选择演示站点，查看双栏文件浏览器</p></section>
    </template>
    <template v-else-if="demo.kind === 'certificate'">
      <div class="otd-form-grid"><label>证书域名<input v-model="address" aria-label="演示证书域名" /></label><label>签发方式<select aria-label="演示签发方式"><option>本地 CA（示例）</option><option>ACME（示例）</option></select></label></div><button data-action="primary" @click="run">{{ demo.action }}</button><section data-region="result" class="otd-result"><pre class="otd-code">{{ response || '尚未生成示例证书详情' }}</pre></section>
    </template>
    <template v-else>
      <div class="otd-toolbar"><span class="otd-chip">plugin.json</span><button data-action="primary" @click="run">{{ demo.action }}</button></div><textarea v-model="manifest" aria-label="演示插件 Manifest" class="otd-code" rows="6"></textarea><section data-region="result" class="otd-result"><pre class="otd-code">{{ response || '编辑 Manifest 后检查字段格式；不加载或执行插件代码。' }}</pre></section>
    </template>
    <p v-if="error" role="alert" class="otd-error">{{ error }}</p>
  </DemoShell>
</template>
