<template>
  <svg aria-hidden="true" focusable="false" class="inline-block shrink-0 align-[-0.14em]"
    width="1.15em" height="1.15em" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4 12h16m-7-7 7 7-7 7" :transform="'rotate(' + angles[direction] + ' 12 12)'" />
  </svg>
</template>

<script setup lang="ts">
const angles = { diagonal: -45, right: 0, down: 90, left: 180 }
withDefaults(defineProps<{ direction?: keyof typeof angles }>(), { direction: 'diagonal' })
</script>
