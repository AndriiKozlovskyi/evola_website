<template>
  <img
    ref="image"
    :src="src"
    :alt="alt"
    :loading="loading"
    decoding="async"
    :class="{ 'photo-loading': pending, 'photo-enter': animate }"
    @load="loaded"
    @error="pending = false"
  />
</template>

<script setup>
const props = defineProps({
  src: { type: String, required: true },
  alt: { type: String, required: true },
  loading: { type: String, default: 'lazy' },
})

const image = ref(null)
const pending = ref(true)
const animate = ref(false)

function loaded() {
  animate.value = pending.value
  pending.value = false
}

function checkCache() {
  if (image.value?.complete) pending.value = false
}

onMounted(checkCache)
watch(() => props.src, () => {
  pending.value = true
  animate.value = false
  nextTick(checkCache)
})
</script>

<style scoped>
.photo-loading {
  background-image: linear-gradient(105deg, transparent 35%, rgb(255 255 255 / 6%) 50%, transparent 65%);
  background-size: 250% 100%;
}
@media (prefers-reduced-motion: no-preference) {
  .photo-loading {
    animation: shimmer 1.4s linear infinite;
  }
  .photo-enter {
    animation: reveal 240ms ease-out;
  }
}
@keyframes shimmer {
  from { background-position: 100% 0; }
  to { background-position: 0 0; }
}
@keyframes reveal {
  from { opacity: 0.3; }
  to { opacity: 1; }
}
</style>
