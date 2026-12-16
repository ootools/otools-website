<script setup>
import { computed, ref } from 'vue';
import DemoShell from './DemoShell.vue';
import { toneStyle } from './tones.mjs';

const { demo } = defineProps({ demo: { type: Object, required: true } });
const style = toneStyle(demo);
const error = ref('');
const ready = ref(false);
const selected = ref(0);

// Markdown
const source = ref('# OTools 工作笔记\n\n把常用工具放在同一个桌面。\n\n- Panel 快速启动\n- 任务堆叠保留工作现场');
const markdownLines = computed(() => source.value.split('\n').map((line) => ({ heading: line.startsWith('# '), list: line.startsWith('- '), text: line.replace(/^(# |\-\s)/, '') })));
const markdownRun = () => {
  if (!source.value.trim()) { error.value = '请输入演示文本'; return; }
  ready.value = !ready.value;
};

// Notes
const notes = ref([{ id: 1, title: '今天的灵感', body: '先把想法记下来，再把它变成作品。', done: false }]);
const notesRun = () => {
  notes.value.push({ id: notes.value.length + 1, title: '新便笺', body: '写下新的想法…', done: false });
  selected.value = notes.value.length - 1;
  ready.value = true;
};

// Resume
const person = ref('林小鱼');
const role = ref('前端开发工程师');
const resumeRun = () => {
  if (!person.value.trim() || !role.value.trim()) { error.value = '请填写姓名和目标岗位'; return; }
  ready.value = true;
};

// Chat
const model = ref('qwen3:8b（示例）');
const messages = ref([{ role: 'assistant', body: '这是预置对话，不连接 Ollama 或在线模型。' }]);
const chatInput = ref('帮我把桌面工作流写成一个清单');
const chatRun = () => {
  if (!chatInput.value.trim()) { error.value = '请输入演示消息'; return; }
  messages.value = [...messages.value, { role: 'user', body: chatInput.value }, { role: 'assistant', body: `示例回答：你提到「${chatInput.value}」。可以先用 Panel 打开工具，再用任务堆叠保留工作现场。（固定模板，非模型生成）` }];
  chatInput.value = '';
  ready.value = true;
};

// Translate
const language = ref('中文');
const original = ref('Desktop tools, always within reach.');
const translated = ref('');
const translateRun = () => {
  if (!original.value.trim()) { error.value = '请输入演示文本'; return; }
  translated.value = language.value === '中文' ? '桌面工具，随手打开。' : 'Desktop tools, always within reach.';
  ready.value = true;
};

// Speech
const voice = ref('清晰女声（预置）');
const speechText = ref('欢迎使用 OTools，让工具触手可及。');
const wave = Array.from({ length: 44 }, (_, i) => 12 + (i * 17) % 53);
const speechRun = () => { if (!speechText.value.trim()) { error.value = '请输入合成文本'; return; } ready.value = true; };

// Writer / AIMP
const topic = ref('桌面工作流');
const article = ref('');
const writerRun = () => {
  if (!topic.value.trim()) { error.value = '请输入文章主题'; return; }
  article.value = `桌面工作流：让灵感更快落地\n\n围绕「${topic.value}」，从一个清晰的入口开始。\n\n一、用 Panel 快速定位工具。\n二、用任务堆叠保留上下文。\n三、回到创作本身。\n\n以上为网页预置模板，不是 AI 生成。`;
  ready.value = true;
};

const run = () => ({ markdown: markdownRun, notes: notesRun, resume: resumeRun, chat: chatRun, translate: translateRun, speech: speechRun }[demo.kind] ?? writerRun)();
</script>

<template>
  <DemoShell :demo="demo">
    <div class="otr-app" :style="style">
      <!-- Markdown: file tree, editor + preview, outline -->
      <template v-if="demo.kind === 'markdown'">
        <header class="otr-topbar"><div class="otr-brand"><span class="otr-brand-mark">M</span><span>海草 Markdown</span></div><span class="otr-spacer"></span><span class="otr-tag">工作笔记.md · {{ source.length }} 字符</span><button type="button" data-action="primary" @click="markdownRun">{{ ready ? '返回分栏编辑' : demo.action }}</button></header>
        <div class="otr-body">
          <aside class="otr-rail"><div class="otr-card-head"><strong>文档树</strong><button class="otr-btn-sm">＋</button></div><div class="otr-list"><button type="button" class="otr-list-row is-selected">▤ 工作笔记.md</button><button type="button" class="otr-list-row">▤ README.md</button><button type="button" class="otr-list-row">▤ 使用指南.md</button></div><div class="otr-muted" style="margin-top:12px">草稿箱 · 3 篇</div></aside>
          <div class="otr-main">
            <div class="otr-subbar"><strong>{{ ready ? '阅读模式' : '编辑与预览' }}</strong><span class="otr-spacer"></span><span class="otr-tag">Markdown</span></div>
            <div class="otr-split" style="flex:1;overflow:hidden;padding:8px">
              <textarea v-if="!ready" v-model="source" class="otr-code otr-code-dark" aria-label="演示 Markdown 源码" spellcheck="false" style="min-height:100%;width:100%"></textarea>
              <article class="otr-paper" data-region="result" style="overflow:auto"><template v-for="(line, i) in markdownLines" :key="i"><h2 v-if="line.heading">{{ line.text }}</h2><p v-else>{{ line.list ? '• ' : '' }}{{ line.text || '　' }}</p></template><p class="otr-muted" style="margin-top:12px">{{ ready ? '阅读模式 · 已按文本渲染，不执行 HTML' : '实时预览' }}</p></article>
            </div>
          </div>
          <aside class="otr-rail"><div class="otr-card-head"><strong>大纲</strong></div><div class="otr-list"><button v-for="line in markdownLines.filter((l) => l.heading || l.list)" :key="line.text" type="button" class="otr-list-row">{{ line.text }}</button></div></aside>
        </div>
      </template>

      <!-- Notes: a real sticky note surface -->
      <template v-else-if="demo.kind === 'notes'">
        <div class="otr-app" style="padding:10px">
          <div class="otr-bar" style="margin-bottom:8px"><span class="otr-brand-mark">N</span><strong>{{ demo.label }}</strong><span class="otr-spacer"></span><span class="otr-tag">{{ notes.length }} 张便笺</span><button type="button" data-action="primary" @click="notesRun">{{ demo.action }}</button></div>
          <div class="otr-split" style="flex:1;min-height:0">
            <div class="otr-card" data-region="result" style="overflow:auto"><div class="otr-card-head"><strong>全部便笺</strong></div><div class="otr-list"><button v-for="(note, i) in notes" :key="note.id" type="button" class="otr-list-row" :class="{ 'is-selected': selected === i }" @click="selected = i"><span class="otr-list-main"><b>{{ note.title }}</b><small>{{ note.body }}</small></span></button></div></div>
            <div class="otr-sticky" style="padding:10px;gap:8px"><div class="otr-bar"><input v-model="notes[selected].title" class="otr-field" aria-label="便笺标题" style="flex:1;background:#fff4be88;border-color:#bea354" /><button class="otr-btn-sm">⋯</button></div><textarea v-model="notes[selected].body" class="otr-field" aria-label="便笺内容" rows="8" style="flex:1;background:#fff4be88;border-color:#bea354"></textarea><div class="otr-bar"><button class="otr-btn-sm" @click="notes[selected].done = !notes[selected].done">{{ notes[selected].done ? '标为待办' : '标记完成' }}</button><span class="otr-spacer"></span><span class="otr-muted">仅保留在此演示实例</span></div></div>
          </div>
        </div>
      </template>

      <!-- Resume helper -->
      <template v-else-if="demo.kind === 'resume'">
        <div class="otr-scroll" data-region="result">
          <div class="otr-card"><div class="eyebrow otr-accent">RESUME HELPER</div><h2 class="otr-title" style="font-size:1.5em">{{ demo.label }}</h2><p class="otr-subtitle">根据基本信息生成一页简历预览，所有内容均为网页示例，不生成文件。</p><div class="otr-bar" style="margin-top:9px"><span class="otr-tag">候选人 {{ person }}</span><span class="otr-tag">目标岗位 {{ role }}</span><span class="otr-tag">项目经历 1</span></div></div>
          <div class="otr-split" style="margin-top:9px">
            <div class="otr-card"><div class="otr-card-title">基本信息</div><label class="otr-field" style="display:block;margin-top:8px">姓名<input v-model="person" class="otr-field" aria-label="简历姓名" style="width:100%;margin-top:4px" /></label><label class="otr-field" style="display:block;margin-top:8px">目标岗位<input v-model="role" class="otr-field" aria-label="目标岗位" style="width:100%;margin-top:4px" /></label><button type="button" data-action="primary" style="margin-top:10px" @click="resumeRun">{{ demo.action }}</button></div>
            <div class="otr-paper"><div v-if="!ready" class="otr-empty">填写基本信息，预览本地简历模板。</div><template v-else><h2 style="color:#2f5c88">{{ person }}</h2><b>{{ role }}</b><hr /><h3>项目经历</h3><b>OTools 桌面工作台 · 示例项目</b><p>构建交互式工具入口，整理组件与工作流程。</p><h3>技能</h3><p>Vue · TypeScript · CSS · 界面设计</p><small>网页示例简历，不含真实履历。</small></template></div>
          </div>
        </div>
      </template>

      <!-- Chat -->
      <template v-else-if="demo.kind === 'chat'">
        <div class="otr-body">
          <aside class="otr-rail otr-rail-wide"><div class="otr-card-head"><strong>本地模型</strong><button class="otr-btn-sm">＋</button></div><button type="button" class="otr-list-row is-selected">▣ qwen3:8b</button><button type="button" class="otr-list-row">▣ llama3</button><div class="otr-muted" style="margin-top:12px">对话记录 2</div><button type="button" class="otr-list-row">桌面工作流</button><button type="button" class="otr-list-row">快捷键清单</button></aside>
          <div class="otr-main"><div class="otr-topbar"><strong>{{ demo.label }}</strong><span class="otr-spacer"></span><select v-model="model" class="otr-field" aria-label="演示模型"><option>qwen3:8b（示例）</option><option>llama3（示例）</option></select><span class="otr-tag">预置对话 · 不连接模型</span></div>
            <div class="otr-scroll" data-region="result"><div v-for="(msg, i) in messages" :key="i" class="otr-card" style="margin-bottom:8px;max-width:85%" :style="msg.role === 'user' ? 'margin-left:auto;background:var(--otr-soft)' : ''"><div class="otr-muted" style="font-size:.85em">{{ msg.role === 'user' ? '你' : model }}</div><p>{{ msg.body }}</p></div></div>
            <div class="otr-subbar"><textarea v-model="chatInput" class="otr-field" aria-label="演示聊天消息" rows="2" style="flex:1"></textarea><button type="button" data-action="primary" @click="chatRun">{{ demo.action }}</button></div>
          </div>
        </div>
      </template>

      <!-- Translate -->
      <template v-else-if="demo.kind === 'translate'">
        <div class="otr-topbar"><div class="otr-brand"><span class="otr-brand-mark">译</span><span>{{ demo.label }}</span></div><div class="otr-seg"><button v-for="engine in ['百度翻译','腾讯交互翻译','有道翻译','DeepL','Google 翻译']" :key="engine" type="button" :class="{ 'is-on': engine === '百度翻译' }">{{ engine }}</button></div><span class="otr-spacer"></span><select v-model="language" class="otr-field" aria-label="翻译目标语言"><option>中文</option><option>English</option></select><button type="button" data-action="primary" @click="translateRun">{{ demo.action }}</button></div>
        <div class="otr-subbar"><span class="otr-mono otr-muted">https://fanyi.demo.invalid/#auto/{{ language === '中文' ? 'zh-CN' : 'en' }}</span><span class="otr-spacer"></span><button class="otr-btn-sm">复制</button></div>
        <div class="otr-split" style="flex:1;overflow:hidden;padding:8px;background:#fff;color:#1f2937">
          <div class="otr-card" style="border-color:#e5e7eb"><div class="otr-card-head"><strong>自动识别</strong><span class="otr-muted">English</span></div><textarea v-model="original" class="otr-field" aria-label="翻译原文" rows="9" style="width:100%;border-color:#e5e7eb;background:#fff;color:#1f2937">{{ original }}</textarea></div>
          <div class="otr-card" style="border-color:#e5e7eb" data-region="result"><div class="otr-card-head"><strong>{{ ready ? '预置翻译结果' : '译文' }}</strong><span class="otr-muted">{{ language }}</span></div><pre class="otr-prose" style="min-height:140px;padding:8px;white-space:pre-wrap">{{ translated || '等待演示翻译，不发送原文到外部服务。' }}</pre></div>
        </div>
      </template>

      <!-- Speech -->
      <template v-else-if="demo.kind === 'speech'">
        <header class="otr-topbar"><span class="otr-bar"><i style="color:#ff5f57">●</i><i style="color:#febc2e">●</i><i style="color:#28c840">●</i></span><strong>{{ demo.label }}</strong><span class="otr-spacer"></span><button type="button" data-action="primary" @click="speechRun">{{ demo.action }}</button></header>
        <div class="otr-body"><aside class="otr-rail"><div class="otr-card-head"><strong>BelugaTTS</strong></div><button type="button" class="otr-list-row is-selected">文本转语音</button><button type="button" class="otr-list-row">音色库</button><button type="button" class="otr-list-row">任务列表</button><div class="otr-muted" style="margin-top:12px">本地引擎 · 示例</div></aside>
          <div class="otr-main"><div class="otr-scroll"><div class="otr-card"><div class="otr-card-head"><strong>合成参数</strong><select v-model="voice" class="otr-field" aria-label="演示声音"><option>清晰女声（预置）</option><option>温暖男声（预置）</option></select></div><label style="display:block">语速 <input type="range" aria-label="演示语速" /></label><label style="display:block">音调 <input type="range" aria-label="演示音调" /></label></div>
              <div class="otr-card" style="margin-top:9px"><textarea v-model="speechText" class="otr-field" aria-label="演示合成文本" rows="3" style="width:100%"></textarea></div>
              <div class="otr-card" style="margin-top:9px" data-region="result"><template v-if="ready"><strong>波形预览 · {{ voice }}</strong><div class="otr-wave" style="margin-top:8px"><i v-for="(height, i) in wave" :key="i" :style="{ height: height + 'px' }"></i></div><p class="otr-muted">{{ speechText.length }} 字符 · 不合成或播放真实语音</p></template><p v-else class="otr-muted">输入文本，生成预置波形示意。</p></div>
            </div>
          </div>
        </div>
      </template>

      <!-- Writer / AIMP -->
      <template v-else>
        <div class="otr-body">
          <aside class="otr-rail otr-rail-wide"><div class="otr-card-head"><strong>{{ demo.label }}</strong></div><button type="button" class="otr-list-row is-selected">▤ 选题策划</button><button type="button" class="otr-list-row">▤ 文章列表</button><button type="button" class="otr-list-row">▤ 草稿箱</button><button type="button" class="otr-list-row">▤ 配图</button><div class="otr-muted" style="margin-top:12px">本地示例 · 不调用模型</div></aside>
          <div class="otr-main"><div class="otr-topbar"><strong>桌面工作流</strong><span class="otr-spacer"></span><span class="otr-tag">大纲 → 草稿 → 预览</span><button type="button" data-action="primary" @click="writerRun">{{ demo.action }}</button></div>
            <div class="otr-split" style="flex:1;overflow:hidden;padding:8px"><div class="otr-card"><div class="otr-card-title">文章主题</div><textarea v-model="topic" class="otr-field" aria-label="文章主题" rows="5" style="width:100%;margin-top:7px"></textarea><p class="otr-muted">固定示例模板，不是 AI 生成。</p></div>
              <div class="otr-card" data-region="result"><pre class="otr-prose" style="min-height:150px">{{ article || '在左侧写下主题，预览一篇示例文章。' }}</pre></div>
            </div>
          </div>
        </div>
      </template>
      <p v-if="error" role="alert" class="otr-error" style="margin:0 9px 7px">{{ error }}</p>
    </div>
  </DemoShell>
</template>
