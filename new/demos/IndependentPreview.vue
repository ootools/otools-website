<script setup>
import { computed, ref } from 'vue';
import DemoShell from './DemoShell.vue';
import { toneStyle } from './tones.mjs';

const { demo } = defineProps({ demo: { type: Object, required: true } });
const style = toneStyle(demo);
const kind = demo.kind;
const result = ref('等待演示操作');
const query = ref('');
const selected = ref(0);
const progress = ref(0);
const playing = ref(false);
const count = ref(0);
const frames = ref(3);
const flipped = ref(false);
const notes = ref(['项目', '角色', '分镜']);

const isCommunity = ['community'].includes(kind);
const isTimeline = ['timeline'].includes(kind);
const isAudio = ['audio', 'music', 'soundcraft', 'player'].includes(kind);
const isPhoto = ['photo', 'compositor', 'image'].includes(kind);
const isDesign = ['design', 'vector', 'cad', 'motion', 'model3d'].includes(kind);
const isEditor = ['editor', 'docs'].includes(kind);
const isFiles = ['files', 'transfer', 'archive'].includes(kind);
const isDashboard = ['calendar', 'rates', 'stock', 'space', 'requests'].includes(kind);
const isGame = ['boardgame', 'game-card', 'snake', 'fishing', 'dressup'].includes(kind);
const isChat = ['chat', 'story'].includes(kind);
const wave = Array.from({ length: 40 }, (_, i) => 14 + (i * 23) % 42);
const topics = ['OTools 桌面工具箱发布 1.0', '分享一个浏览器里的工作流', '插件开发的十个细节', '本周热门工具盘点'];
const fileRows = ['README.md', 'assets/logo.svg', 'docs/guide.md', 'src/main.ts'];

function run() {
  if (kind === 'boardgame') count.value += 3;
  else if (kind === 'game-card') count.value += 1;
  else if (kind === 'snake' || kind === 'fishing') count.value += 10;
  else if (kind === 'dressup') { flipped.value = !flipped.value; count.value = 1; }
  else if (kind === 'timeline') progress.value = 12;
  else if (isAudio || kind === 'slides' || kind === 'player') { playing.value = true; progress.value = 24; }
  else if (kind === 'gif' || kind === 'story') frames.value += 1;
  else if (kind === 'photo' || kind === 'compositor' || kind === 'image') flipped.value = !flipped.value;
  else if (kind === 'qr' || kind === 'color' || kind === 'calc' || kind === 'regex') count.value += 1;
  else if (kind === 'wish') count.value += 1;
  else if (kind === 'release') frames.value = 120;
  else if (kind === 'device' || kind === 'vm') count.value = 1;
  else count.value += 1;
  result.value = `${demo.expected} · ${demo.hint}`;
}
</script>

<template>
  <DemoShell :demo="demo">
    <div class="otr-app" :style="style">
      <header class="otr-topbar">
        <div class="otr-brand"><span class="otr-brand-mark">{{ demo.label.slice(0, 1) }}</span><span>{{ demo.label }}<small>{{ demo.family }} plugin</small></span></div>
        <span class="otr-spacer"></span>
        <span class="otr-tag">{{ kind }}</span>
        <button type="button" :data-tour="demo.id === 'otools-concat' ? 'concat-play' : undefined" data-action="primary" @click="run">{{ demo.action }}</button>
      </header>

      <div data-region="result" style="display:flex;flex:1;min-width:0;min-height:0;flex-direction:column">
        <!-- Community / forum -->
        <template v-if="isCommunity">
          <div class="otr-body">
            <aside class="otr-rail"><div class="otr-card-head"><strong>节点</strong></div><button v-for="nav in demo.navigation" :key="nav" type="button" class="otr-list-row" :class="{ 'is-selected': nav === demo.navigation[0] }">{{ nav }}</button></aside>
            <div class="otr-main"><div class="otr-subbar"><strong>{{ demo.navigation[0] }}</strong><span class="otr-spacer"></span><span class="otr-muted">预置主题 · 不联网</span></div><div class="otr-scroll otr-list"><button v-for="(topic, i) in topics" :key="topic" type="button" class="otr-list-row" :class="{ 'is-selected': selected === i }" @click="selected = i"><span class="otr-avatar">{{ i + 1 }}</span><span class="otr-list-main"><b>{{ topic }}</b><small>{{ i + 3 }} 回复 · 示例用户</small></span></button><p class="otr-muted">{{ result }}</p></div></div>
            <aside class="otr-rail"><div class="otr-card"><div class="otr-card-title">社区数据</div><div class="otr-muted">主题 {{ topics.length }}</div><div class="otr-muted">在线 128</div></div></aside>
          </div>
        </template>

        <!-- Video / audio timeline -->
        <template v-else-if="isTimeline || isAudio">
          <div class="otr-body"><aside class="otr-rail otr-rail-wide"><div class="otr-card-head"><strong>{{ isAudio ? '素材' : '素材库' }}</strong></div><div class="otr-list"><button v-for="item in ['clip-01.mp4','clip-02.mp4','audio.wav']" :key="item" type="button" class="otr-list-row">▣ {{ item }}</button></div></aside>
            <div class="otr-main"><div class="otr-canvas-stage" style="background:#11151d;color:#e4ebf5"><div style="text-align:center"><div style="font-size:2em;opacity:.7">{{ isAudio ? '♫' : '▶' }}</div><div>{{ playing || progress ? demo.expected : '预览区 · ' + demo.label }}</div></div></div>
              <div class="otr-subbar"><strong>时间线</strong><span class="otr-spacer"></span><span class="otr-mono">{{ progress ? '00:12' : '00:00' }} / 00:18</span></div>
              <div style="padding:8px;display:grid;gap:5px;background:var(--otr-soft);max-height:130px;overflow:auto"><div v-for="(track, i) in ['视频', '音频', '字幕']" :key="track" class="otr-card" style="padding:5px"><div class="otr-muted" style="font-size:.85em">{{ track }}</div><div class="otr-progress"><i :style="{ width: (progress ? 60 + i * 8 : 18 + i * 5) + '%' }"></i></div></div></div>
            </div>
          </div>
        </template>

        <!-- Image editor -->
        <template v-else-if="isPhoto">
          <div class="otr-body"><aside class="otr-rail"><div class="otr-card-head"><strong>工具</strong></div><button v-for="t in ['选择','裁剪','滤镜','文字']" :key="t" type="button" class="otr-list-row" :class="{ 'is-selected': t === '滤镜' }">{{ t }}</button></aside>
            <div class="otr-main"><div class="otr-subbar"><strong>画布</strong><span class="otr-spacer"></span><span class="otr-tag">{{ flipped ? demo.expected : '原始预览' }}</span></div><div class="otr-canvas-stage"><div style="width:min(70%,320px);aspect-ratio:4/3;border-radius:8px;background:linear-gradient(135deg,#6b8fd4,#d99b7a);display:grid;place-items:center;color:#fff;font-size:2em">{{ flipped ? '◉' : '▣' }}</div></div></div>
            <aside class="otr-rail"><div class="otr-card-head"><strong>图层</strong></div><button v-for="t in ['背景','主体','调整']" :key="t" type="button" class="otr-list-row">{{ t }}</button></aside>
          </div>
        </template>

        <!-- Design / CAD / 3D canvas -->
        <template v-else-if="isDesign">
          <div class="otr-body"><aside class="otr-rail"><div class="otr-card-head"><strong>工具</strong></div><button v-for="t in ['选择','钢笔','矩形','文字']" :key="t" type="button" class="otr-list-row" :class="{ 'is-selected': t === '矩形' }">{{ t }}</button></aside>
            <div class="otr-main otr-main"><div class="otr-canvas-stage otr-canvas-stage" style="background-image:radial-gradient(var(--otr-line) 1px,transparent 1px);background-size:18px 18px"><svg viewBox="0 0 460 220" style="width:100%"><path d="M40 170V50h170v120zm170-80h200v80H210z" fill="none" stroke="var(--otr-accent)" stroke-width="2" /><circle cx="110" cy="110" r="26" fill="var(--otr-accent)" opacity=".65" /><rect v-if="count" x="270" y="80" width="110" height="60" fill="var(--otr-accent)" opacity=".35" /><text x="40" y="205" fill="var(--otr-muted)" font-size="11">{{ count ? demo.expected : '矢量示意画布' }}</text></svg></div></div>
            <aside class="otr-rail"><div class="otr-card-head"><strong>属性</strong></div><div class="otr-card"><div class="otr-muted">宽度 240</div><div class="otr-muted">高度 120</div><div class="otr-muted">填充 60%</div></div></aside>
          </div>
        </template>

        <!-- Code / document editor -->
        <template v-else-if="isEditor">
          <div class="otr-body"><aside class="otr-rail"><div class="otr-card-head"><strong>文件</strong></div><button v-for="f in fileRows" :key="f" type="button" class="otr-list-row" :class="{ 'is-selected': selected === fileRows.indexOf(f) }" @click="selected = fileRows.indexOf(f)">▤ {{ f }}</button></aside>
            <div class="otr-main"><div class="otr-subbar"><strong>{{ fileRows[selected] }}</strong><span class="otr-spacer"></span><span class="otr-muted otr-muted">本地示例</span></div><div class="otr-scroll otr-code otr-code-dark" style="display:block"><div v-for="(line, i) in ['# OTools Demo', '独立插件保持自己的状态', '所有内容都是固定示例']" :key="line"><span class="otr-muted">{{ String(i + 1).padStart(2, '0') }}</span> {{ line }}</div><div class="otr-accent">{{ result }}</div></div></div></div>
        </template>

        <!-- Spreadsheet -->
        <template v-else-if="kind === 'spreadsheet'">
          <div class="otr-scroll"><div class="otr-subbar"><strong>fx</strong><span class="otr-code" style="padding:2px 7px">=SUM(B2:B3)</span></div><table class="otr-table"><thead><tr><th></th><th>A</th><th>B</th><th>C</th></tr></thead><tbody><tr><td>1</td><td>项目</td><td>数量</td><td>金额</td></tr><tr><td>2</td><td>示例服务</td><td>4</td><td>48</td></tr><tr><td>3</td><td>设计资源</td><td>8</td><td>80</td></tr><tr><td>4</td><td><b>合计</b></td><td>12</td><td>¥128</td></tr></tbody></table><p class="otr-muted otr-muted">{{ result }}</p></div>
        </template>

        <!-- Slides -->
        <template v-else-if="kind === 'slides'">
          <div class="otr-body"><aside class="otr-rail"><div class="otr-card-head"><strong>幻灯片</strong></div><button v-for="i in 3" :key="i" type="button" class="otr-list-row otr-list-row" :class="{ 'is-selected': selected === i - 1 }" @click="selected = i - 1">第 {{ i }} 页</button></aside>
            <div class="otr-main"><div class="otr-canvas-stage"><div class="otr-paper" style="width:min(80%,420px);aspect-ratio:16/9;display:grid;place-items:center;text-align:center"><div><small>SLIDE {{ selected + 1 }}</small><h2>把工具放在手边</h2><p>在一个桌面里继续你的工作流。</p></div></div></div><div class="otr-statusbar"><span>{{ result }}</span></div></div></div>
        </template>

        <!-- File manager / archive -->
        <template v-else-if="isFiles">
          <div class="otr-body"><aside class="otr-rail"><div class="otr-card-head"><strong>位置</strong></div><button v-for="n in demo.navigation" :key="n" type="button" class="otr-list-row" :class="{ 'is-selected': n === demo.navigation[0] }">{{ n }}</button></aside>
            <div class="otr-main"><div class="otr-subbar"><strong>全部文件</strong><span class="otr-spacer"></span><span class="otr-tag">{{ fileRows.length }} 项</span></div><div class="otr-scroll otr-list"><button v-for="(file, i) in fileRows" :key="file" type="button" class="otr-list-row" :class="{ 'is-selected': selected === i }" @click="selected = i"><span>▣</span><span class="otr-list-main"><b>{{ file }}</b><small>示例文件 · {{ i + 2 }} KB</small></span></button></div></div>
            <aside class="otr-rail"><div class="otr-card"><div class="otr-card-title">详情</div><div class="otr-muted">{{ fileRows[selected] }}</div><div class="otr-muted">{{ result }}</div></div></aside>
          </div>
        </template>

        <!-- Dashboard / calendar / stock -->
        <template v-else-if="isDashboard">
          <div class="otr-scroll"><div class="otr-metrics"><div v-for="(metric, i) in demo.navigation" :key="metric" class="otr-metric"><small>{{ metric }}</small><b>{{ i === 0 ? demo.expected : (count + i * 3) }}</b></div></div>
            <div class="otr-card" style="margin-top:9px"><div class="otr-card-title">示例概览</div><div style="display:flex;align-items:end;gap:8px;height:120px;padding-top:10px"><i v-for="i in 12" :key="i" style="flex:1;border-radius:3px 3px 0 0;background:var(--otr-accent);opacity:.72" :style="{ height: (18 + i * 7 + count * 4) + '%' }"></i></div></div>
            <p class="otr-muted">{{ result }}</p>
          </div>
        </template>

        <!-- Game -->
        <template v-else-if="isGame">
          <div class="otr-canvas-stage"><div style="text-align:center"><div style="font-size:3em">{{ kind === 'dressup' ? '♛' : kind === 'fishing' ? '♒' : '◉' }}</div><div class="otr-metric" style="margin-top:8px"><small>示例状态</small><b>{{ count ? demo.expected : '准备开始' }}</b></div></div></div>
        </template>

        <!-- Chat / storyboard -->
        <template v-else-if="isChat">
          <div class="otr-scroll otr-list"><div v-if="kind === 'story'" class="otr-grid otr-cols-3"><div v-for="i in frames" :key="i" class="otr-card" style="aspect-ratio:4/3;display:grid;place-items:center">{{ notes[(i - 1) % notes.length] }} · 镜头 {{ i }}</div></div><template v-else><div class="otr-card"><b>{{ demo.label }}</b><p class="otr-muted">这是预置对话，不连接在线模型。</p></div><div v-if="count" class="otr-card"><b>你</b><p class="otr-muted">{{ query || demo.hint }}</p></div></template><p class="otr-muted">{{ result }}</p></div>
        </template>

        <!-- Utility tool / generic workspace -->
        <template v-else>
          <div class="otr-body"><aside class="otr-rail"><div class="otr-card-head"><strong>{{ demo.navigation[0] }}</strong></div><button v-for="n in demo.navigation" :key="n" type="button" class="otr-list-row" :class="{ 'is-selected': n === demo.navigation[0] }">{{ n }}</button></aside>
            <div class="otr-main"><div class="otr-subbar"><strong>{{ demo.navigation[0] }}</strong><span class="otr-spacer"></span><span class="otr-tag">本地示例</span></div>
              <div class="otr-scroll otr-grid" style="grid-template-rows:auto minmax(0,1fr)"><input v-model="query" class="otr-field" aria-label="演示工作区输入" :placeholder="demo.hint" /><div class="otr-card" style="display:grid;place-items:center;min-height:120px;text-align:center"><div><div class="otr-empty-mark" style="margin:auto">{{ kind === 'qr' ? '▦' : kind === 'color' ? '◐' : kind === 'calc' ? '∑' : 'OT' }}</div><b>{{ result }}</b><p class="otr-muted">所有内容都来自固定示例，操作只影响当前插件实例。</p></div></div></div>
            </div>
          </div>
        </template>
      </div>
    </div>
  </DemoShell>
</template>
