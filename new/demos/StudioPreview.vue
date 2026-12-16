<script setup>
import { computed, ref } from 'vue';
import DemoShell from './DemoShell.vue';
import { toneStyle } from './tones.mjs';

const { demo } = defineProps({ demo: { type: Object, required: true } });
const style = toneStyle(demo);
const error = ref('');
const playing = ref(false);
const recording = ref(false);
const frames = ref(3);
const selected = ref(0);
const format = ref('GIF');
const clip = ref('全屏');
const elapsed = ref(0);
const levels = Array.from({ length: 48 }, (_, i) => 14 + (i * 29) % 48);
const status = computed(() => demo.kind === 'audio' ? (playing.value ? '播放中' : '已暂停') : demo.kind === 'gif' ? `${frames.value} 帧` : recording.value ? '录制中' : '待机');

const audioRun = () => { playing.value = !playing.value; };
const gifRun = () => { frames.value += 1; selected.value = frames.value - 1; };
const recordingRun = () => { recording.value = !recording.value; elapsed.value = recording.value ? 0 : 12; };
const run = () => ({ audio: audioRun, gif: gifRun }[demo.kind] ?? recordingRun)();
</script>

<template>
  <DemoShell :demo="demo">
    <div class="otr-app" :style="style">
      <!-- AudioLab multitrack workstation -->
      <template v-if="demo.kind === 'audio'">
        <header class="otr-topbar"><div class="otr-brand"><span class="otr-brand-mark">♫</span><span>AudioLab<small>Multi-track Editor</small></span></div><span class="otr-spacer"></span><span class="otr-tag">{{ status }}</span><button type="button" data-action="primary" @click="audioRun">{{ playing ? '暂停演示音频' : demo.action }}</button></header>
        <div class="otr-body">
          <aside class="otr-rail otr-rail-wide"><div class="otr-card-head"><strong>素材库</strong></div><div class="otr-list"><button v-for="item in ['主音轨.wav','环境音.wav','旁白草稿.wav']" :key="item" type="button" class="otr-list-row">♫ {{ item }}</button></div><div class="otr-card" style="margin-top:9px"><div class="otr-card-title">工程</div><div class="otr-muted">demo-session · 3 轨</div></div></aside>
          <div class="otr-main"><div class="otr-subbar"><button type="button">⏮</button><button type="button">{{ playing ? '⏸' : '▶' }}</button><button type="button">⏹</button><span class="otr-mono">00:00 / 00:18</span><span class="otr-spacer"></span><span class="otr-tag">48 kHz · 24 bit</span></div>
            <div class="otr-scroll" data-region="result"><div class="otr-subbar"><strong>{{ status }}</strong><span class="otr-spacer"></span><span class="otr-muted">示例音频 · 不发出真实声音</span></div><div class="otr-card"><div class="otr-card-head"><strong>主音轨</strong><span class="otr-muted">00:18</span></div><div class="otr-wave"><i v-for="(height, i) in levels" :key="i" :style="{ height: height + 'px' }" :class="{ off: i % 4 !== 0 }"></i></div></div><div class="otr-card" style="margin-top:8px"><div class="otr-card-head"><strong>环境音</strong></div><div class="otr-wave" style="min-height:44px"><i v-for="(height, i) in levels.slice(0, 34)" :key="i" :style="{ height: (height / 2) + 'px' }" class="off"></i></div></div><div class="otr-card" style="margin-top:8px"><div class="otr-card-head"><strong>混音器</strong></div><div class="otr-bar"><span>音量</span><input type="range" aria-label="演示音量" /><span>声像</span><input type="range" aria-label="演示声像" /></div></div></div>
          </div>
        </div>
      </template>

      <!-- GIF frame studio -->
      <template v-else-if="demo.kind === 'gif'">
        <header class="otr-topbar"><div class="otr-brand"><span class="otr-brand-mark">G</span><span>GIF 动图制作<small>Frame Studio</small></span></div><span class="otr-tag">frame-sequence</span><span class="otr-spacer"></span><label>输出 <select v-model="format" class="otr-field"><option>GIF</option><option>WebP</option></select></label><button type="button" data-action="primary" @click="gifRun">{{ demo.action }}</button></header>
        <div class="otr-body"><aside class="otr-rail"><div class="otr-card-head"><strong>项目</strong></div><button type="button" class="otr-list-row is-selected">▤ frame-sequence</button><div class="otr-muted" style="margin-top:10px">帧 {{ frames }} · 480 × 480</div></aside>
          <div class="otr-main"><div class="otr-subbar"><strong>预览</strong><span class="otr-spacer"></span><span class="otr-tag">{{ status }}</span></div>
            <div data-region="result" style="display:flex;flex:1;min-height:0;flex-direction:column"><div class="otr-subbar"><strong>{{ status }}</strong><span class="otr-spacer"></span><span class="otr-muted">帧 {{ selected + 1 }} · 480 × 480</span></div><div class="otr-canvas-stage"><div style="display:grid;place-items:center;width:min(60%,220px);aspect-ratio:1;border-radius:18px;background:linear-gradient(135deg,#263754,#573f63);color:#fff;font-size:2em">OT</div></div></div>
            <div class="otr-subbar"><strong>时间线</strong><span class="otr-spacer"></span><span class="otr-muted">{{ format }} 导出仅为界面预览</span></div>
            <div class="otr-bar" style="padding:7px;overflow:auto"><button v-for="i in frames" :key="i" type="button" class="otr-btn-sm" :class="{ 'otr-btn-primary': selected === i - 1 }" @click="selected = i - 1">帧 {{ i }}</button></div>
          </div>
        </div>
      </template>

      <!-- Screen recorder -->
      <template v-else>
        <header class="otr-topbar"><div class="otr-brand"><span class="otr-brand-mark">●</span><span>屏幕录制<small>Recording Studio</small></span></div><span class="otr-spacer"></span><button type="button">录制权限</button><button type="button">历史</button><button type="button" data-action="primary" @click="recordingRun">{{ recording ? '停止模拟录制' : demo.action }}</button></header>
        <div class="otr-body"><div class="otr-main"><div class="otr-subbar"><label>录制范围 <select v-model="clip" class="otr-field" aria-label="录制范围"><option>全屏</option><option>窗口</option><option>区域</option></select></label><span class="otr-spacer"></span><span class="otr-tag" :class="recording ? 'is-bad' : ''">{{ status }}</span></div>
          <div class="otr-scroll" data-region="result"><div class="otr-subbar"><strong>{{ status }}</strong><span class="otr-spacer"></span><span class="otr-muted">{{ recording ? '示例录屏中，不捕获真实画面' : '等待开始模拟录制' }}</span></div><div class="otr-canvas-stage" style="min-height:160px;background:#12161e;color:#dce6f3"><div style="text-align:center"><span :class="recording ? 'otr-bad' : 'otr-muted'" style="font-size:2em">●</span><div>{{ recording ? 'REC' : '预览' }} · {{ clip }} · {{ recording ? '00:' + String(elapsed).padStart(2, '0') : '—' }}</div></div></div><div class="otr-metrics" style="margin-top:9px"><div class="otr-metric"><small>音频</small><b>已启用</b></div><div class="otr-metric"><small>光标</small><b>隐藏</b></div><div class="otr-metric"><small>输出</small><b>MP4</b></div></div></div>
          <div class="otr-statusbar"><span>{{ recording ? '录制中 · 不捕获屏幕、摄像头或麦克风' : '待机 · 点击「开始模拟录制」' }}</span></div>
        </div><aside class="otr-rail"><div class="otr-card-title">格式</div><div class="otr-muted" style="margin-top:7px">MP4 · 1080p</div><div class="otr-muted">帧率 30 fps</div><div class="otr-muted">音频 AAC</div></aside></div>
      </template>
      <p v-if="error" role="alert" class="otr-error" style="margin:0 9px 7px">{{ error }}</p>
    </div>
  </DemoShell>
</template>
