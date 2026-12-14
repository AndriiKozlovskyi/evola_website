<template>
  <section id="works" class="w-full max-w-6xl py-14">
    <div class="mx-auto mb-10 max-w-2xl text-center">
      <span class="section-label">{{ t('conversionPage.galleryKicker') }}</span>
      <h2 class="section-title">{{ t('conversionPage.galleryTitle') }}</h2>
      <p class="mt-4 text-sm text-neutral-400 sm:text-base">{{ t('conversionPage.gallerySubtitle') }}</p>
    </div>
    <div
      ref="track"
      class="track flex snap-x snap-mandatory gap-3 overflow-x-auto sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible"
      @scroll.passive="syncSlide"
    >
      <button
        v-for="(photo, i) in photos" :key="photo.src" type="button"
        class="flex min-w-0 basis-full shrink-0 snap-center snap-always flex-col overflow-hidden rounded-2xl border border-white/10 bg-brand-surface text-left transition-colors hover:border-brand-accent/60 focus-visible:outline-brand-accent"
        aria-haspopup="dialog" @click="show(i)"
      >
        <PhotoImage :src="photo.src" :alt="photo.alt" loading="lazy"
          :class="photo.portrait ? 'sm:aspect-[3/4]' : 'sm:aspect-[4/3]'"
          class="aspect-square w-full bg-[#242223] object-contain" />
        <span class="flex w-full items-center justify-between gap-1 p-3 text-xs font-semibold sm:p-4 sm:text-sm">
          {{ photo.label }} <span aria-hidden="true" class="text-lg text-brand-accent"><UiArrow /></span>
        </span>
      </button>
    </div>
    <div class="mt-4 flex items-center justify-center gap-5 sm:hidden">
      <button type="button" class="control" :aria-label="t('conversionPage.prevPhoto')" @click="slide(-1)"><UiArrow direction="left" /></button>
      <span aria-live="polite" class="text-sm tabular-nums text-neutral-300">{{ current + 1 }} / {{ photos.length }}</span>
      <button type="button" class="control" :aria-label="t('conversionPage.nextPhoto')" @click="slide(1)"><UiArrow direction="right" /></button>
    </div>
    <p class="mt-6 text-center text-sm text-neutral-400">{{ t('conversionPage.suitableNote') }}</p>
    <dialog
      ref="viewer" class="m-auto w-[94vw] max-w-4xl rounded-2xl border border-white/10 bg-brand-surface p-0 text-white backdrop:bg-black/85"
      :aria-label="t('conversionPage.galleryKicker')" @click.self="viewer.close()"
      @keydown.left.prevent="move(-1)" @keydown.right.prevent="move(1)"
    >
      <div v-if="active !== null">
        <button type="button" class="control absolute right-3 top-3" :aria-label="t('conversionPage.closePhoto')" @click="viewer.close()">×</button>
        <PhotoImage loading="eager" :src="photos[active].src" :alt="photos[active].alt" class="h-[68dvh] w-full object-contain" />
        <div class="flex items-center justify-between gap-3 p-3">
          <button type="button" class="control" :aria-label="t('conversionPage.prevPhoto')" @click="move(-1)"><UiArrow direction="left" /></button>
          <p aria-live="polite" class="text-center text-sm">{{ photos[active].label }} · {{ active + 1 }}/{{ photos.length }}</p>
          <button type="button" class="control" :aria-label="t('conversionPage.nextPhoto')" @click="move(1)"><UiArrow direction="right" /></button>
        </div>
      </div>
    </dialog>
  </section>
</template>

<script setup>
const { t } = useI18n()
const photos = computed(() => [
  { src: '/assets/studio-bike1.webp', label: t('conversionPage.photo1Label'), alt: t('conversionPage.imageAltGiant') },
  { src: '/assets/kross29.webp', label: 'KROSS · 29″', alt: 'KROSS 29″' },
  { src: '/assets/kross-hero.webp', label: 'KROSS', alt: t('home.bikePhoto') },
  { src: '/assets/studio-bike2.webp', label: t('conversionPage.photo2Label'), alt: t('conversionPage.imageAltWheeler'), portrait: true },
  { src: '/assets/giant26.webp', label: 'Giant · 26″', alt: 'Giant 26″', portrait: true },
  { src: '/assets/studio-bike3.webp', label: t('conversionPage.photo3Label'), alt: t('conversionPage.imageAltRockrider'), portrait: true },
])
const track = ref(null)
const current = ref(0)
const viewer = ref(null)
const active = ref(null)

function syncSlide() {
  const { scrollLeft, scrollWidth, clientWidth } = track.value
  const range = scrollWidth - clientWidth
  current.value = range > 0
    ? Math.round(Math.max(0, Math.min(1, scrollLeft / range)) * (photos.value.length - 1))
    : 0
}

function slide(step) {
  const count = photos.value.length
  const index = (current.value + step + count) % count
  const el = track.value
  el.scrollTo({ left: index * (el.scrollWidth - el.clientWidth) / (count - 1) })
}

async function show(i) {
  active.value = i
  await nextTick()
  viewer.value.showModal()
}

function move(step) {
  active.value = (active.value + step + photos.value.length) % photos.value.length
}
</script>

<style scoped>
.track {
  scrollbar-width: none;
}
.track::-webkit-scrollbar {
  display: none;
}
@media (prefers-reduced-motion: no-preference) {
  .track {
    scroll-behavior: smooth;
  }
}
.control {
  @apply grid h-11 w-11 shrink-0 place-items-center rounded-full bg-black/60 text-xl hover:bg-brand-accent;
}
</style>
