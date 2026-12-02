<script setup>
import { computed, ref } from 'vue';
import DemoShell from './DemoShell.vue';
const { demo }=defineProps({demo:{type:Object,required:true}});
const playing=ref(false), recording=ref(false), error=ref(''), frames=ref(3), selected=ref(0), format=ref('GIF'), clip=ref('全屏'), elapsed=ref(0), track=ref('主音轨');
const levels=Array.from({length:48},(_,i)=>14+(i*29%48));
const result=computed(()=>demo.kind==='audio'?(playing.value?'播放中':'已暂停'):demo.kind==='gif'?`${frames.value} 帧`:recording.value?'录制中':'待机');
function run(){error.value='';if(demo.kind==='audio'){playing.value=!playing.value;return;}if(demo.kind==='gif'){frames.value++;return;}if(!recording.value){recording.value=true;elapsed.value=0;}else{recording.value=false;elapsed.value=12;}}
</script>
<template>
  <DemoShell :demo="demo">
    <template v-if="demo.kind==='audio'">
      <div class="otd-toolbar"><b>音频素材库</b><select v-model="track" aria-label="演示音轨"><option>主音轨</option><option>环境音（示例）</option></select><button data-action="primary" @click="run">{{ playing?'暂停演示音频':demo.action }}</button></div><section data-region="result" class="otd-result"><div class="otd-track"><span>▶</span><b>{{ track }}</b><small>00:00　/　00:18</small></div><div class="otd-wave"><i v-for="(height,i) in levels" :key="i" :style="{height:height+'px',opacity:playing&&i%4===0?1:.65}"></i></div><div class="otd-timeline"><span :style="{width:playing?'42%':'0%'}"></span></div><p>{{ result }} · 预置波形示意，不读取本机音频。</p></section>
    </template>
    <template v-else-if="demo.kind==='gif'">
      <div class="otd-toolbar"><b>frame-sequence</b><select v-model="format" aria-label="演示输出格式"><option>GIF</option><option>WebP</option></select><button data-action="primary" @click="run">{{ demo.action }}</button></div><section data-region="result" class="otd-result"><div class="otd-frame-stage"><div class="otd-frame-art">OT</div></div><div class="otd-frame-strip"><button v-for="i in frames" :key="i" :class="{'is-selected':selected===i-1}" @click="selected=i-1">帧 {{ i }}</button></div><p>{{ result }} · {{ format }} 导出仅为界面预览，不生成文件。</p></section>
    </template>
    <template v-else>
      <div class="otd-toolbar"><select v-model="clip" aria-label="录制范围"><option>全屏</option><option>窗口</option><option>区域</option></select><button data-action="primary" @click="run">{{ recording?'停止模拟录制':demo.action }}</button></div><section data-region="result" class="otd-result"><div class="otd-record-preview"><span class="otd-rec-dot" :class="{'is-live':recording}"></span><b>{{ recording?'REC':'预览' }}</b><strong>{{ clip }}</strong><code>{{ recording?'00:'+String(elapsed).padStart(2,'0'):'—' }}</code></div><div class="otd-metrics"><span>音频 <b>已启用</b></span><span>光标 <b>隐藏</b></span><span>输出 <b>MP4（示例）</b></span></div><p>{{ result }} · 不捕获屏幕、摄像头或麦克风。</p></section>
    </template>
    <p v-if="error" role="alert" class="otd-error">{{ error }}</p>
  </DemoShell>
</template>
