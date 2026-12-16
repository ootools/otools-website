<script setup>
import { computed, ref } from 'vue';
import DemoShell from './DemoShell.vue';
import { toneStyle } from './tones.mjs';

const { demo } = defineProps({ demo: { type: Object, required: true } });
const style = toneStyle(demo);
const error = ref('');
const ready = ref(false);
const tab = ref('响应体');

// HTTP
const method = ref('GET');
const address = ref('https://api.otools.test/plugins');
const response = ref('');
const collection = [
  { folder: 'OTools API', items: [{ method: 'GET', name: '获取插件列表', on: true }, { method: 'POST', name: '创建任务' }, { method: 'GET', name: '获取更新清单' }] },
  { folder: '用户中心', items: [{ method: 'GET', name: '当前用户' }, { method: 'PATCH', name: '更新偏好' }] },
];
const httpRun = () => {
  error.value = '';
  try {
    const url = new URL(address.value);
    if (!['http:', 'https:'].includes(url.protocol)) throw new Error();
  } catch { error.value = '请输入有效的演示连接地址，例如 https://api.otools.test/plugins'; return; }
  response.value = JSON.stringify({ demo: true, method: method.value, path: new URL(address.value).pathname, plugins: [{ id: 'otools-git', enabled: true }, { id: 'otools-dbm', enabled: true }] }, null, 2);
  ready.value = true;
};

// MQTT
const connected = ref(false);
const topic = ref('otools/demo');
const payload = ref('{"message":"hello"}');
const messages = ref([]);
const mqttRun = () => {
  connected.value = !connected.value;
  messages.value = connected.value
    ? [{ topic: 'otools/demo', body: '{"message":"hello","demo":true}', at: '10:09:02' }]
    : [];
  ready.value = connected.value;
};

// Pakcap
const selected = ref(0);
const filter = ref('');
const sessions = [
  { method: 'GET', path: '/api/plugins', status: 200, size: '2.4 KB', time: '18 ms' },
  { method: 'POST', path: '/api/events', status: 201, size: '148 B', time: '26 ms' },
  { method: 'GET', path: '/assets/app.js', status: 200, size: '81 KB', time: '9 ms' },
];
const visibleSessions = computed(() => sessions.filter((s) => s.path.includes(filter.value)));
const captureRun = () => { ready.value = !ready.value; };

// Terminal
const command = ref('');
const terminal = ref(['OTools 网页终端 · 仅支持 pwd / ls / whoami / help / clear，不执行系统命令。']);
const terminalRun = () => {
  const cmd = command.value.trim() || 'whoami';
  const answers = { pwd: '/home/otools-demo', ls: 'README.md  plugins/  package.json', whoami: 'otools-demo', help: 'pwd · ls · whoami · clear · help（网页模拟，无系统执行）' };
  if (cmd === 'clear') terminal.value = [];
  else terminal.value = [...terminal.value, `$ ${cmd}`, answers[cmd] ?? '仅支持演示命令：pwd / ls / whoami / clear / help'];
  command.value = '';
  ready.value = true;
};

// FTP
const path = ref('/');
const transferred = ref([]);
const ftpRun = () => {
  ready.value = !ready.value;
  path.value = '/';
};

// SSL
const domain = ref('demo.otools.test');
const certificate = ref('');
const sslRun = () => {
  error.value = '';
  if (!/^(?:[a-z0-9-]+\.)+[a-z]{2,}$/i.test(domain.value.trim())) { error.value = '请输入有效域名，例如 demo.otools.test'; return; }
  certificate.value = domain.value.trim();
  ready.value = true;
};

// Developer tools
const manifest = ref('{\n  "packid": "demo-plugin",\n  "entry": "dist/index.html",\n  "version": "0.1.0"\n}');
const validated = ref('');
const devRun = () => {
  error.value = '';
  try {
    const data = JSON.parse(manifest.value);
    if (!data.packid || !data.entry || !/^\d+\.\d+\.\d+$/.test(data.version ?? '')) throw new Error('需要 packid、entry 和语义版本号 version');
    validated.value = `校验通过 · ${data.packid}\n入口：${data.entry}\n版本：${data.version}\n仅校验示例，未加载插件`;
    ready.value = true;
  } catch (e) { error.value = 'Manifest 无效：' + e.message; }
};

const run = () => ({ request: httpRun, mqtt: mqttRun, capture: captureRun, terminal: terminalRun, ftp: ftpRun, certificate: sslRun, developer: devRun }[demo.kind] ?? devRun)();
</script>

<template>
  <DemoShell :demo="demo">
    <div class="otr-app" :style="style">
      <!-- HTTP workbench: collection tree + request/response workspace -->
      <template v-if="demo.kind === 'request'">
        <header class="otr-topbar">
          <div class="otr-brand"><span class="otr-brand-mark">H</span><span>蓝鲸 HTTP<small>HTTP Workbench</small></span></div>
          <span class="otr-spacer"></span>
          <span class="otr-tag">{{ ready ? '200 OK · 18 ms' : '未连接 · 本地示例' }}</span>
        </header>
        <div class="otr-body">
          <aside class="otr-rail">
            <div class="otr-card-head"><strong>请求集合</strong><button class="otr-btn-sm" aria-label="新建请求">＋</button></div>
            <input class="otr-field" aria-label="搜索请求" placeholder="搜索请求…" />
            <div class="otr-list" style="margin-top:8px">
              <div v-for="group in collection" :key="group.folder">
                <div class="otr-muted" style="padding:5px 3px">⌄ {{ group.folder }}</div>
                <button v-for="item in group.items" :key="item.name" type="button" class="otr-list-row" :class="{ 'is-selected': item.on }" @click="method = item.method; address = 'https://api.otools.test/plugins'; item.on = true">
                  <span class="otr-tag is-accent" style="font-size:.75em">{{ item.method }}</span><span class="otr-list-main"><b>{{ item.name }}</b></span>
                </button>
              </div>
            </div>
            <div style="margin-top:10px;padding:5px 3px" class="otr-muted">⌄ 环境变量 · Demo</div>
            <div style="padding:5px 3px" class="otr-muted">⌄ 历史记录</div>
          </aside>
          <div class="otr-main">
            <div class="otr-tabs"><button type="button" class="is-on">获取插件列表</button><button type="button">＋</button></div>
            <div class="otr-subbar">
              <select v-model="method" aria-label="HTTP 方法" class="otr-btn-sm"><option>GET</option><option>POST</option><option>PUT</option><option>PATCH</option></select>
              <input v-model="address" class="otr-field" style="flex:1" aria-label="演示请求地址" placeholder="https://…" />
              <button type="button" data-action="primary" @click="httpRun">发送</button>
            </div>
            <div class="otr-subbar"><span class="otr-muted">超时 30 s</span><span class="otr-muted">跟随重定向</span><span class="otr-spacer"></span><span class="otr-tag">OpenAPI 3.0</span></div>
            <div class="otr-grid" style="flex:1;min-height:0;padding:8px;overflow:auto;grid-template-rows:auto minmax(0,1fr)">
              <div class="otr-card">
                <div class="otr-tabs"><button v-for="name in ['Params', 'Headers', 'Body']" :key="name" type="button" :class="{ 'is-on': tab === name }" @click="tab = name">{{ name }}</button></div>
                <table class="otr-table" style="min-width:0;margin-top:6px"><thead><tr><th></th><th>Key</th><th>Value</th></tr></thead><tbody><tr v-if="tab === 'Headers'"><td><input type="checkbox" checked aria-label="启用请求头" /></td><td>Accept</td><td>application/json</td></tr><tr v-else-if="tab === 'Body'"><td colspan="3" class="otr-muted">none · 请求体为空</td></tr><tr v-else><td><input type="checkbox" checked aria-label="启用参数" /></td><td>limit</td><td>20</td></tr></tbody></table>
              </div>
              <div class="otr-card" data-region="result" style="display:flex;flex-direction:column;min-height:0">
                <div class="otr-card-head"><strong>响应</strong><span class="otr-tag" :class="ready ? 'is-good' : ''">{{ ready ? '200 OK' : '等待演示请求' }}</span><span class="otr-muted">{{ ready ? '18 ms · 1.2 KB · application/json' : '未发起任何网络请求' }}</span><span class="otr-spacer"></span><button class="otr-btn-sm">保存</button></div>
                <pre class="otr-code otr-code-dark" style="flex:1">{{ response || '// 点击「发送」，查看示例响应' }}</pre>
              </div>
            </div>
          </div>
        </div>
        <p v-if="error" role="alert" class="otr-error" style="margin:0 9px 7px">{{ error }}</p>
      </template>

      <!-- MQTT studio: connection rail + session workspace -->
      <template v-else-if="demo.kind === 'mqtt'">
        <header class="otr-topbar">
          <div class="otr-brand"><span class="otr-brand-mark">M</span><span>MQTT 调试<small>MQTT Studio</small></span></div>
          <span class="otr-tag" :class="connected ? 'is-good' : ''"><i class="otr-dot" :class="{ on: connected }"></i>{{ connected ? '在线 1/2' : '离线 0/2' }}</span>
          <span class="otr-spacer"></span>
          <span class="otr-muted">订阅 {{ connected ? 3 : 0 }} · 消息 {{ messages.length }}</span>
          <button type="button" data-action="primary" @click="mqttRun">{{ connected ? '断开演示 Broker' : demo.action }}</button>
        </header>
        <div class="otr-body">
          <aside class="otr-rail">
            <div class="otr-card-head"><strong>连接管理</strong><button class="otr-btn-sm">＋</button></div>
            <input class="otr-field" aria-label="搜索连接" placeholder="搜索连接…" />
            <div class="otr-list" style="margin-top:8px">
              <button type="button" class="otr-list-row is-selected"><i class="otr-dot on"></i><span class="otr-list-main"><b>本地 Broker</b><small>mqtt://demo.example:1883</small></span><span class="otr-tag">TLS</span></button>
              <button type="button" class="otr-list-row"><i class="otr-dot"></i><span class="otr-list-main"><b>测试 Broker</b><small>mqtt://test.example:1883</small></span></button>
            </div>
            <div style="margin-top:auto;padding-top:8px" class="otr-muted">仅保存在当前演示实例</div>
          </aside>
          <div class="otr-main">
            <div class="otr-tabs"><button type="button" class="is-on">● 本地 Broker</button></div>
            <div class="otr-subbar"><span class="otr-muted">订阅主题</span><span class="otr-tag">{{ topic }}</span><span class="otr-tag">QoS 0</span><span class="otr-spacer"></span><span class="otr-muted">消息记录</span></div>
            <div class="otr-scroll" data-region="result" style="display:flex;flex-direction:column">
              <div class="otr-metrics"><div class="otr-metric"><small>连接状态</small><b :class="connected ? 'otr-good' : 'otr-muted'">{{ connected ? 'CONNECTED' : 'DISCONNECTED' }}</b></div><div class="otr-metric"><small>已订阅</small><b>{{ connected ? 3 : 0 }}</b></div><div class="otr-metric"><small>收到消息</small><b>{{ messages.length }}</b></div></div>
              <div class="otr-list" style="margin-top:9px">
                <div v-if="!messages.length" class="otr-empty">尚未连接 · 点击「连接演示 Broker」开始本地模拟</div>
                <div v-for="(msg, index) in messages" :key="index" class="otr-card"><div class="otr-card-head"><span class="otr-tag is-accent">{{ msg.topic }}</span><span class="otr-muted">{{ msg.at }}</span></div><pre class="otr-code">{{ msg.body }}</pre></div>
              </div>
            </div>
            <div class="otr-subbar"><input v-model="topic" class="otr-field" aria-label="演示 MQTT 主题" /><input v-model="payload" class="otr-field" aria-label="演示 MQTT 消息" /><button type="button" :disabled="!connected" @click="messages.push({ topic, body: payload, at: '10:09:12' })">发布</button></div>
          </div>
        </div>
      </template>

      <!-- Pakcap: capture toolbar, session list and request detail -->
      <template v-else-if="demo.kind === 'capture'">
        <header class="otr-topbar">
          <div class="otr-brand"><span class="otr-brand-mark">P</span><span>Pakcap<small>HTTPS Capture</small></span></div>
          <span class="otr-tag">127.0.0.1:8888</span><span class="otr-tag">HTTPS 解密：开启</span>
          <span class="otr-spacer"></span>
          <button type="button" data-action="primary" @click="captureRun">{{ ready ? '停止模拟抓包' : demo.action }}</button>
          <button type="button">根证书</button>
        </header>
        <div class="otr-subbar"><span class="otr-dot" :class="{ on: ready }"></span><span>{{ ready ? '捕获中 · 3 个会话' : '未运行 · 不安装证书、不修改系统代理' }}</span><span class="otr-spacer"></span><span class="otr-muted">过滤</span><input v-model="filter" class="otr-field" aria-label="过滤演示抓包请求" placeholder="路径关键字" /></div>
        <div class="otr-body">
          <div class="otr-rail otr-rail-wide" style="border-right:1px solid var(--otr-line)">
            <div class="otr-card-head"><strong>会话列表</strong><span class="otr-tag">{{ ready ? visibleSessions.length : 0 }}</span></div>
            <div v-if="!ready" class="otr-empty">开始后显示预置 HTTPS 会话</div>
            <div v-else class="otr-list">
              <button v-for="(item, index) in visibleSessions" :key="item.path" type="button" class="otr-list-row" :class="{ 'is-selected': selected === index }" @click="selected = index"><span class="otr-tag is-accent">{{ item.method }}</span><span class="otr-list-main"><b>{{ item.path }}</b><small>{{ item.status }} · {{ item.size }} · {{ item.time }}</small></span></button>
            </div>
          </div>
          <div class="otr-main">
            <div class="otr-subbar"><strong>请求详情</strong><span class="otr-spacer"></span><span class="otr-muted">仅预置样本</span></div>
            <div class="otr-scroll" data-region="result">
              <template v-if="ready && visibleSessions[selected]">
                <div class="otr-tag is-accent" style="margin-bottom:8px">{{ visibleSessions[selected].method }} {{ visibleSessions[selected].path }}</div>
                <div class="otr-metrics"><div class="otr-metric"><small>方法</small><b>{{ visibleSessions[selected].method }}</b></div><div class="otr-metric"><small>路径</small><b>{{ visibleSessions[selected].path }}</b></div><div class="otr-metric"><small>状态</small><b class="otr-good">{{ visibleSessions[selected].status }}</b></div><div class="otr-metric"><small>大小</small><b>{{ visibleSessions[selected].size }}</b></div></div>
                <div class="otr-card" style="margin-top:9px"><div class="otr-card-title">响应体</div><pre class="otr-code" style="margin-top:6px">{{ JSON.stringify({ demo: true, path: visibleSessions[selected].path, plugins: ['otools-git', 'otools-dbm'] }, null, 2) }}</pre></div>
              </template>
              <div v-else class="otr-empty">点击「开始模拟抓包」查看示例会话</div>
            </div>
          </div>
        </div>
      </template>

      <!-- Terminal: server rail + terminal tabs -->
      <template v-else-if="demo.kind === 'terminal'">
        <div class="otr-body">
          <aside class="otr-rail">
            <div class="otr-card-head"><strong>服务器</strong><button class="otr-btn-sm">＋</button></div>
            <input class="otr-field" aria-label="搜索会话" placeholder="搜索会话…" />
            <div class="otr-muted" style="margin:10px 3px 4px">本地</div>
            <button type="button" class="otr-list-row is-selected"><i class="otr-dot on"></i><span class="otr-list-main"><b>本地演示</b><small>zsh · 网页模拟</small></span></button>
            <div class="otr-muted" style="margin:10px 3px 4px">SSH 连接</div>
            <button type="button" class="otr-list-row"><i class="otr-dot"></i><span class="otr-list-main"><b>dev-server</b><small>10.0.0.12:22</small></span></button>
            <button type="button" class="otr-list-row"><i class="otr-dot"></i><span class="otr-list-main"><b>staging-db</b><small>10.0.0.21:22</small></span></button>
            <div style="margin-top:auto;padding-top:8px" class="otr-muted">快捷键 Cmd K 搜索</div>
          </aside>
          <div class="otr-main">
            <div class="otr-topbar"><div class="otr-brand"><span>本地演示</span></div><div class="otr-seg"><button type="button" class="is-on">终端</button><button type="button">SFTP</button><button type="button">转发</button></div><span class="otr-spacer"></span><span class="otr-tag">zsh · 模拟</span><button type="button" data-action="primary" @click="terminalRun">{{ demo.action }}</button></div>
            <div data-region="result" class="otr-scroll otr-code otr-code-dark" style="display:flex;flex-direction:column;background:#0b100f;color:#d5e6d9">
              <pre style="flex:1">{{ terminal.join('\n') }}</pre>
              <form style="display:flex;gap:6px;align-items:center;margin-top:8px" @submit.prevent="terminalRun"><label style="display:flex;flex:1;gap:5px;align-items:center"><span>otools-demo %</span><input v-model="command" aria-label="演示终端命令" autocomplete="off" spellcheck="false" style="flex:1;border:0;background:transparent;color:inherit;font:inherit" /></label></form>
            </div>
          </div>
        </div>
      </template>

      <!-- FTP: connection rail + dual-pane browser -->
      <template v-else-if="demo.kind === 'ftp'">
        <header class="otr-topbar">
          <div class="otr-brand"><span class="otr-brand-mark">F</span><span>蓝鱼 FTP<small>FTP Workspace</small></span></div>
          <span class="otr-tag">sftp://demo.example:22</span><span class="otr-spacer"></span><span class="otr-tag" :class="ready ? 'is-good' : ''">{{ ready ? '已连接 · 演示站点' : '未连接' }}</span>
          <button type="button" data-action="primary" @click="ftpRun">{{ ready ? '断开演示站点' : demo.action }}</button>
        </header>
        <div class="otr-body">
          <aside class="otr-rail">
            <div class="otr-card-head"><strong>站点管理</strong><button class="otr-btn-sm">＋</button></div>
            <button type="button" class="otr-list-row is-selected"><i class="otr-dot on"></i><span class="otr-list-main"><b>Demo Site</b><small>sftp://demo.example</small></span></button>
            <button type="button" class="otr-list-row"><i class="otr-dot"></i><span class="otr-list-main"><b>Backup</b><small>ftp://backup.example</small></span></button>
            <div style="margin-top:auto;padding:6px" class="otr-muted">传输队列 {{ transferred.length }}</div>
          </aside>
          <div class="otr-main">
            <div class="otr-subbar"><strong>文件浏览</strong><span class="otr-tag">根目录 {{ path }}</span><span class="otr-spacer"></span><span class="otr-muted">{{ ready ? '双栏浏览器 · 不读写本机文件' : '连接后显示双栏文件浏览器' }}</span></div>
            <div class="otr-scroll otr-split" data-region="result">
              <div class="otr-card"><div class="otr-card-head"><strong>本地示例</strong><span class="otr-muted">/Projects</span></div><div class="otr-list"><div class="otr-list-row">▤ README.md</div><div class="otr-list-row">▤ logo.svg</div><div class="otr-list-row">▤ package.json</div></div></div>
              <div class="otr-card"><div class="otr-card-head"><strong>远端示例</strong><span class="otr-muted">{{ path }}</span></div><div v-if="!ready" class="otr-empty">等待演示连接</div><div v-else class="otr-list"><button type="button" class="otr-list-row" @click="path = '/public_html'">📁 public_html</button><button type="button" class="otr-list-row" @click="transferred.push(path === '/' ? 'welcome.txt' : 'index.html')">▤ {{ path === '/' ? 'welcome.txt' : 'index.html' }} · ↓ 模拟下载</button></div></div>
            </div>
            <div class="otr-statusbar"><span>队列：{{ transferred.length ? transferred.join('、') + ' · 模拟传输完成' : '空' }}</span><span class="otr-spacer"></span><span>SFTP · 示例站点</span></div>
          </div>
        </div>
      </template>

      <!-- SSL certificate manager -->
      <template v-else-if="demo.kind === 'certificate'">
        <header class="otr-topbar"><div class="otr-brand"><span class="otr-brand-mark">S</span><span>SSL 证书</span></div><span class="otr-spacer"></span><button type="button">刷新</button><button type="button" data-action="primary" @click="sslRun">{{ demo.action }}</button></header>
        <div class="otr-body">
          <aside class="otr-rail"><div class="otr-card-head"><strong>证书中心</strong></div><button type="button" class="otr-list-row is-selected">ACME 证书</button><button type="button" class="otr-list-row">本地 CA</button><button type="button" class="otr-list-row">DNS 挑战</button><button type="button" class="otr-list-row">签发日志</button></aside>
          <div class="otr-main">
            <div class="otr-subbar"><strong>证书列表</strong><span class="otr-spacer"></span><span class="otr-tag">ACME 账户 · demo@example.com</span></div>
            <div class="otr-scroll" data-region="result">
              <div class="otr-card"><div class="otr-card-head"><strong>签发域名</strong><input v-model="domain" class="otr-field" aria-label="演示证书域名" /></div><div class="otr-muted">签发方式：本地 CA（示例） · 有效期 90 天 · 不可用于真实 TLS</div></div>
              <div v-if="!certificate" class="otr-empty">尚未生成示例证书</div>
              <div v-else class="otr-card" style="margin-top:9px"><div class="otr-card-head"><strong>CN={{ certificate }}</strong><span class="otr-tag is-good">VALID · 示例</span></div><pre class="otr-code">Issuer: OTools DEMO CA\nSerial: DEMO-0001\n有效期：90 天（示例）</pre></div>
            </div>
          </div>
        </div>
      </template>

      <!-- Host developer tools -->
      <template v-else>
        <header class="otr-topbar"><div class="otr-brand"><span class="otr-brand-mark">D</span><span>开发者工具<small>Plugin Manifest</small></span></div><span class="otr-spacer"></span><span class="otr-tag">本地校验 · 不加载插件</span><button type="button" data-action="primary" @click="devRun">{{ demo.action }}</button></header>
        <div class="otr-body">
          <aside class="otr-rail"><button type="button" class="otr-list-row is-selected">开发中插件</button><button type="button" class="otr-list-row">Manifest</button><button type="button" class="otr-list-row">调试日志</button></aside>
          <div class="otr-main"><div class="otr-subbar"><strong>plugin.json</strong><span class="otr-spacer"></span><span class="otr-muted">仅检查字段格式，不执行插件代码</span></div><div class="otr-scroll otr-grid" style="grid-template-rows:auto minmax(0,1fr)"><textarea v-model="manifest" class="otr-code otr-code-dark" aria-label="演示插件 Manifest" rows="7" spellcheck="false"></textarea><pre class="otr-code" data-region="result">{{ validated || '编辑 Manifest 后检查字段格式；不加载或执行插件代码。' }}</pre></div></div>
        </div>
      </template>
      <p v-if="error" role="alert" class="otr-error" style="margin:0 9px 7px">{{ error }}</p>
    </div>
  </DemoShell>
</template>
