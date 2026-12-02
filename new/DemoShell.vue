<script setup>
import DemoShell from './demos/DemoShell.vue';

defineOptions({ inheritAttrs: false });
</script>

<template>
  <DemoShell v-bind="$attrs">
    <slot />
  </DemoShell>
</template>
