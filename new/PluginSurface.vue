<script setup>
import { ref } from 'vue';
import MarketPreview from './MarketPreview.vue';
import GitPreview from './GitPreview.vue';
import DatabasePreview from './DatabasePreview.vue';
import AndroidPreview from './AndroidPreview.vue';
import DeveloperPreview from './demos/DeveloperPreview.vue';
import ServicePreview from './demos/ServicePreview.vue';
import SystemPreview from './demos/SystemPreview.vue';
import EditorPreview from './demos/EditorPreview.vue';
import CanvasPreview from './demos/CanvasPreview.vue';
import StudioPreview from './demos/StudioPreview.vue';
import UtilityPreview from './demos/UtilityPreview.vue';
import { builtinDemos } from './demos/registry.mjs';
import IndependentPreview from './demos/IndependentPreview.vue';
import { independentDemos } from './demos/independent-registry.mjs';
import { updateMarketStep } from './panel-model.mjs';

defineOptions({ inheritAttrs: false });
defineProps({
  id: { type: String, required: true },
  app: { type: Object, required: true },
});
const marketStep = ref(0);
const renderers = { Developer: DeveloperPreview, Service: ServicePreview, System: SystemPreview, Editor: EditorPreview, Canvas: CanvasPreview, Studio: StudioPreview, Utility: UtilityPreview, Independent: IndependentPreview };
const selectMarketStep = (step) => {
  marketStep.value = updateMarketStep(marketStep.value, step);
};
</script>

<template>
  <div class="otx-plugin-surface-inner" :aria-label="app.label + '插件工作区'">
    <MarketPreview v-if="id === 'market'" :step="marketStep" interactive @select="selectMarketStep" />
    <GitPreview v-else-if="id === 'git'" />
    <DatabasePreview v-else-if="id === 'dbm'" />
    <AndroidPreview v-else-if="id === 'android-mirror'" />
    <component
      v-else-if="(builtinDemos[app.packid]?.family !== 'existing' && renderers[builtinDemos[app.packid]?.family]) || independentDemos[app.packid]"
      :is="renderers[builtinDemos[app.packid]?.family ?? independentDemos[app.packid]?.family]"
      :demo="builtinDemos[app.packid] ?? independentDemos[app.packid]"
    />
    <div v-else class="otx-plugin-unavailable" role="status">
      <strong>{{ app.label }}</strong>
      <small>暂未提供此插件的演示界面</small>
      <small>可返回首页体验 Git、数据库、安卓镜像或插件市场</small>
    </div>
  </div>
</template>
