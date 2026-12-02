<script setup>
import { computed, ref } from 'vue';
import DemoShell from './DemoShell.vue';
const { demo }=defineProps({demo:{type:Object,required:true}});
const source=ref(demo.kind==='translate'?'Desktop tools, always within reach.':demo.kind==='speech'?'欢迎使用 OTools，让工具触手可及。':demo.kind==='markdown'?'# OTools 工作笔记\n\n把常用工具放在同一个桌面。\n\n- Panel 快速启动\n- 任务堆叠保留工作现场':'用 OTools 整理我的桌面工作流');
const ready=ref(false), error=ref(''), selected=ref(0), person=ref('林小鱼'), role=ref('前端开发工程师'), language=ref('中文'), model=ref('qwen3:8b（示例）'), voice=ref('清晰女声（预置）');
const notes=ref([{id:1,title:'今天的灵感',body:'先把想法记下来，再把它变成作品。',done:false}]);
const messages=ref([{role:'assistant',body:'这是预置对话，不连接 Ollama 或在线模型。'}]);
const result=ref('');
const markdownLines=computed(()=>source.value.split('\n').map(line=>({heading:line.startsWith('# '),list:line.startsWith('- '),text:line.replace(/^(# |\- )/,'')})));
const wave=Array.from({length:44},(_,i)=>12+(i*17%53));
function run(){
  error.value='';
  if(demo.kind==='notes'){notes.value.push({id:notes.value.length+1,title:'新便笺',body:'写下新的想法…',done:false});selected.value=notes.value.length-1;return;}
  if(demo.kind==='resume'){if(!person.value.trim()||!role.value.trim()){error.value='请填写姓名和目标岗位';return;}ready.value=true;return;}
  if(!source.value.trim()){error.value='请输入演示文本';return;}
  if(demo.kind==='markdown'){ready.value=!ready.value;return;}
  if(demo.kind==='chat'){messages.value.push({role:'user',body:source.value},{role:'assistant',body:`示例回答：你提到「${source.value}」。可以先用 Panel 打开工具，再用任务堆叠保留工作现场。（固定模板，非模型生成）`});source.value='';return;}
  ready.value=true;
  if(demo.kind==='writer')result.value=`桌面工作流：让灵感更快落地\n\n围绕「${source.value}」，从一个清晰的入口开始。\n\n一、用 Panel 快速定位工具。\n二、用任务堆叠保留上下文。\n三、回到创作本身。\n\n以上为网页预置模板，不是 AI 生成。`;
  if(demo.kind==='translate')result.value=language.value==='中文'?`桌面工具，随手打开。\n\n预置译文示例；当前原文：${source.value}`:`Desktop tools, always within reach.\n\n预置译文示例；当前原文：${source.value}`;
}
</script>
<template>
  <DemoShell :demo="demo">
    <template v-if="demo.kind==='markdown'">
      <div class="otd-toolbar"><code>工作笔记.md</code><span>{{ source.length }} 字符</span><button data-action="primary" @click="run">{{ ready?'返回分栏编辑':demo.action }}</button></div>
      <section data-region="result" class="otd-result"><b>{{ ready?'阅读模式':'编辑与预览' }}</b><div class="otd-editor-split" :class="{'is-reading':ready}"><textarea v-if="!ready" v-model="source" aria-label="演示 Markdown 源码" class="otd-code" rows="10"></textarea><article class="otd-paper"><template v-for="(line,i) in markdownLines" :key="i"><h2 v-if="line.heading">{{ line.text }}</h2><p v-else>{{ line.list?'• ':'' }}{{ line.text || '　' }}</p></template></article></div></section>
    </template>
    <template v-else-if="demo.kind==='notes'">
      <div class="otd-toolbar"><b>{{ notes.length }} 张便笺</b><button data-action="primary" @click="run">{{ demo.action }}</button></div><section data-region="result" class="otd-result otd-note-board"><button v-for="(note,i) in notes" :key="note.id" class="otd-note-tab" :class="{'is-selected':selected===i}" @click="selected=i">{{ note.title }}{{ note.done?' ✓':'' }}</button><article class="otd-sticky"><input v-model="notes[selected].title" aria-label="便笺标题" /><textarea v-model="notes[selected].body" aria-label="便笺内容" rows="6"></textarea><button @click="notes[selected].done=!notes[selected].done">{{ notes[selected].done?'标为待办':'标记完成' }}</button><small>仅保留在此演示实例，不写入本机便笺。</small></article></section>
    </template>
    <template v-else-if="demo.kind==='resume'">
      <div class="otd-form-grid"><label>姓名<input v-model="person" aria-label="简历姓名" /></label><label>目标岗位<input v-model="role" aria-label="目标岗位" /></label></div><button data-action="primary" @click="run">{{ demo.action }}</button><section data-region="result" class="otd-result"><article v-if="ready" class="otd-paper otd-resume"><h2>{{ person }}</h2><b>{{ role }}</b><hr /><h3>项目经历</h3><b>OTools 桌面工作台 · 示例项目</b><p>构建交互式工具入口，整理组件与工作流程。</p><h3>技能</h3><p>Vue · TypeScript · CSS · 界面设计</p><small>网页示例简历，不含真实履历，不生成文件。</small></article><p v-else>填写基本信息，预览本地简历模板。</p></section>
    </template>
    <template v-else-if="demo.kind==='chat'">
      <div class="otd-toolbar"><select v-model="model" aria-label="演示模型"><option>qwen3:8b（示例）</option><option>llama3（示例）</option></select><span class="otd-chip">预置对话 · 不连接模型</span></div><section data-region="result" class="otd-result otd-chat"><article v-for="(msg,i) in messages" :key="i" :class="msg.role"><b>{{ msg.role==='user'?'你':model }}</b><p>{{ msg.body }}</p></article></section><div class="otd-toolbar"><textarea v-model="source" aria-label="演示聊天消息" rows="2" placeholder="输入问题…"></textarea><button data-action="primary" @click="run">{{ demo.action }}</button></div>
    </template>
    <template v-else-if="demo.kind==='translate'">
      <div class="otd-toolbar"><span>自动识别 →</span><select v-model="language" aria-label="翻译目标语言"><option>中文</option><option>English</option></select><button data-action="primary" @click="run">{{ demo.action }}</button></div><div class="otd-editor-split"><textarea v-model="source" aria-label="翻译原文" rows="9"></textarea><section data-region="result" class="otd-result"><b>{{ ready?'预置翻译结果':'译文' }}</b><pre class="otd-prose">{{ result || '等待演示翻译，不发送原文到外部服务。' }}</pre></section></div>
    </template>
    <template v-else-if="demo.kind==='speech'">
      <div class="otd-toolbar"><select v-model="voice" aria-label="演示声音"><option>清晰女声（预置）</option><option>温暖男声（预置）</option></select><button data-action="primary" @click="run">{{ demo.action }}</button></div><textarea v-model="source" aria-label="演示合成文本" rows="3"></textarea><section data-region="result" class="otd-result"><template v-if="ready"><b>波形预览 · {{ voice }}</b><div class="otd-wave" aria-label="预置示意波形"><i v-for="(height,i) in wave" :key="i" :style="{height:height+'px'}"></i></div><p>{{ source.length }} 字符 · 不合成或播放真实语音，不调用付费接口。</p></template><p v-else>输入文本，生成预置波形示意。</p></section>
    </template>
    <template v-else>
      <div class="otd-toolbar"><b>文章创作台</b><span class="otd-chip">固定示例模板</span><button data-action="primary" @click="run">{{ demo.action }}</button></div><div class="otd-editor-split"><div><label>文章主题<textarea v-model="source" aria-label="文章主题" rows="6"></textarea></label><p>大纲 → 草稿 → 预览</p></div><section data-region="result" class="otd-result"><pre class="otd-prose">{{ result || '在左侧写下主题，预览一篇示例文章。' }}</pre></section></div>
    </template>
    <p v-if="error" role="alert" class="otd-error">{{ error }}</p>
  </DemoShell>
</template>
