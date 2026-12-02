<script setup>
defineProps({ name: { type: String, required: true } });
const paths = {
  folder: 'M3 7V5h6l2 2h10v13H3V7Z',
  file: 'M6 3h8l4 4v14H6V3Zm8 0v5h4M9 12h6M9 16h6',
  branch: 'M6 7v10M18 7v3a5 5 0 0 1-5 5H6M8 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm0 14a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM20 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  history: 'M3 11a9 9 0 1 1 2 7M3 5v6h6m3-5v6l4 2',
  pull: 'M12 3v13m-5-5 5 5 5-5M4 18v3h16v-3',
  push: 'M12 17V4m-5 5 5-5 5 5M4 18v3h16v-3',
  refresh: 'M20 7a9 9 0 1 0 1 8M20 2v6h-6',
  table: 'M3 4h18v16H3V4Zm0 5h18M3 14h18M9 9v11M15 9v11',
  database: 'M21 6c0 2-4 4-9 4S3 8 3 6s4-4 9-4 9 2 9 4ZM3 6v12c0 2 4 4 9 4s9-2 9-4V6M3 12c0 2 4 4 9 4s9-2 9-4',
  phone: 'M7 2h10v20H7V2Zm3 3h4m-3 14h2',
  rotate: 'M5 9V4h5M5 4l14 14M19 15v5h-5M8 5l3-3 11 11-3 3M5 8l-3 3 11 11 3-3',
  settings: 'M10 3h4l1 3 3 1 3 3v4l-3 1-1 3-3 3h-4l-1-3-3-1-3-3v-4l3-1 1-3 3-3Zm5 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
};
</script>

<template>
  <svg class="otw-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="paths[name] || paths.file" /></svg>
</template>
