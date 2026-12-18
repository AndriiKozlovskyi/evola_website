<script setup lang="ts">
const props = defineProps<{ language?: string }>()
const { t, locale } = useI18n()
const localePath = useLocalePath()
const lang = computed(() => props.language || locale.value)
const copy = (key: string) => t('rescue.' + key, {}, { locale: lang.value })
</script>

<template>
  <NuxtLink :to="localePath('/evola-rescue', lang)"
    class="group my-8 flex w-full max-w-6xl flex-col gap-4 rounded-2xl border border-brand-accent/40 bg-brand-accent/5 p-5 hover:border-brand-accent focus-visible:outline-brand-accent sm:flex-row sm:items-center sm:justify-between sm:p-7">
    <div>
      <span class="text-xs font-bold uppercase tracking-widest text-brand-accent">Evola Rescue 24/7</span>
      <h2 class="mt-1 text-xl font-bold sm:text-2xl">{{ copy('prompt') }}</h2>
      <p class="mt-2 text-sm text-neutral-300 sm:text-base">{{ copy('teaser') }}</p>
    </div>
    <span class="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 rounded-xl bg-brand-accent px-5 text-sm font-bold group-hover:bg-brand-accentHover">
      {{ copy('action') }} <UiArrow />
    </span>
  </NuxtLink>
</template>
