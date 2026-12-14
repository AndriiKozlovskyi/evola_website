<template>
  <section class="w-full max-w-6xl mx-auto py-16" data-purpose="how-it-works-section">
    <div class="text-center max-w-2xl mx-auto mb-14">
      <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/25 text-brand-accent text-xs font-semibold uppercase tracking-wider mb-4">{{ t('home.steps') }}</div>
      <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white mb-4">{{ t('home.stepsTitle') }}</h2>
    </div>
    <ol class="grid grid-cols-1 gap-10 md:grid-cols-3">
      <li
        v-for="(step, index) in steps"
        :key="step"
        class="relative flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-brand-surface px-4 py-6 text-center"
      >
        <span aria-hidden="true" class="flex h-10 w-10 items-center justify-center rounded-full bg-brand-accent font-bold text-white shadow-lg shadow-brand-accent/20">
          {{ index + 1 }}
        </span>
        <h3 class="flex flex-1 items-center text-lg font-bold leading-snug text-white">
          {{ t(step) }}
        </h3>
        <svg
          v-if="index < steps.length - 1"
          aria-hidden="true"
          class="absolute -bottom-8 left-1/2 h-6 w-6 -translate-x-1/2 rotate-90 text-brand-accent md:-right-8 md:bottom-auto md:left-auto md:top-1/2 md:translate-x-0 md:-translate-y-1/2 md:rotate-0"
          viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
          stroke-linecap="round" stroke-linejoin="round"
        >
          <path d="M4 12h16m-7-7 7 7-7 7" />
        </svg>
      </li>
    </ol>
  </section>
</template>

<script setup>
const steps = ['home.contact', 'home.testRide', 'home.start']
const { t } = useI18n()
</script>
