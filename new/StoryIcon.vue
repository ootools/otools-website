<script setup>
defineProps({ name: { type: String, required: true } });
const paths = {
  search: 'M21 21l-4.3-4.3M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',
  pin: 'm16 3 5 5-4 1-2 6-2 2-6-6 2-2 6-2 1-4ZM10 14l-7 7',
  close: 'm6 6 12 12M18 6 6 18',
  plus: 'M12 5v14M5 12h14',
  more: 'M12 5h.01M12 12h.01M12 19h.01',
  grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  home: 'm3 11 9-8 9 8M5 10v11h5v-7h4v7h5V10',
  store: 'M5 8h14l2 13H3L5 8Zm4 2V6a3 3 0 0 1 6 0v4',
  wifi: 'M2 8.5a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0M8.5 15.5a5.5 5.5 0 0 1 7 0M12 19h.01',
  battery: 'M3 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm20 4v4M4 9h13v6H4z',
  play: 'm8 5 12 7-12 7V5Z',
  pause: 'M9 5v14M15 5v14',
  replay: 'M3 12a9 9 0 1 1 4 7.5M3 6v6h6',
  check: 'm5 12 4 4L19 6',
  arrow: 'M4 12h15m-5-5 5 5-5 5',
  back: 'M20 12H5m5 5-5-5 5-5',
};
</script>

<template>
  <svg class="otx-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" :stroke-width="name === 'more' ? 3.1 : 1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path :d="paths[name]" />
  </svg>
</template>
