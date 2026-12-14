<template>
  <section class="w-full max-w-6xl mx-auto py-16" data-purpose="benefits-section" id="batteries">
    <div class="text-center max-w-2xl mx-auto mb-14">
      <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/25 text-brand-accent text-xs font-semibold uppercase tracking-wider mb-4">{{ t('home.benefits') }}</div>
      <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white mb-4">{{ t('home.benefitsTitle') }}</h2>
      <p class="text-neutral-400 text-sm sm:text-base">{{ t('home.benefitsIntro') }}</p>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      <!-- Benefit 1 -->
      <div class="rounded-2xl bg-brand-surface border border-white/10 p-6 hover:bg-white/[0.05] transition-colors">
        <div class="w-11 h-11 rounded-xl bg-brand-accent/15 border border-brand-accent/30 flex items-center justify-center text-brand-accent mb-5">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" stroke-linecap="round" stroke-linejoin="round"></path>
          </svg>
        </div>
        <h3 class="text-base font-bold text-white mb-2">{{ t('home.freeService') }}</h3>
        <p class="text-sm text-neutral-400 leading-relaxed">{{ t('home.serviceDesc') }}</p>
      </div>
      <!-- Benefit 2 -->
      <div class="rounded-2xl bg-brand-surface border border-white/10 p-6 hover:bg-white/[0.05] transition-colors">
        <div class="w-11 h-11 rounded-xl bg-brand-accent/15 border border-brand-accent/30 flex items-center justify-center text-brand-accent mb-5">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" stroke-linecap="round" stroke-linejoin="round"></path>
          </svg>
        </div>
        <h3 class="text-base font-bold text-white mb-2">{{ t('home.replacement') }}</h3>
        <p class="text-sm text-neutral-400 leading-relaxed">{{ t('home.replacementDesc') }}</p>
      </div>
      <!-- Benefit 3 -->
      <div class="rounded-2xl bg-brand-surface border border-white/10 p-6 hover:bg-white/[0.05] transition-colors">
        <div class="w-11 h-11 rounded-xl bg-brand-accent/15 border border-brand-accent/30 flex items-center justify-center text-brand-accent mb-5">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M13 10V3L4 14h7v7l9-11h-7z" stroke-linecap="round" stroke-linejoin="round"></path>
          </svg>
        </div>
        <h3 class="text-base font-bold text-white mb-2">{{ t('home.batteriesTitle') }}</h3>
        <p class="text-sm text-neutral-400 leading-relaxed">{{ t('home.batteriesDesc') }}</p>
      </div>
      <!-- Benefit 4 -->
      <div class="rounded-2xl bg-brand-surface border border-white/10 p-6 hover:bg-white/[0.05] transition-colors">
        <div class="w-11 h-11 rounded-xl bg-brand-accent/15 border border-brand-accent/30 flex items-center justify-center text-brand-accent mb-5">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" stroke-linecap="round" stroke-linejoin="round"></path>
          </svg>
        </div>
        <h3 class="text-base font-bold text-white mb-2">{{ t('home.pickup') }}</h3>
        <p class="text-sm text-neutral-400 leading-relaxed">{{ t('home.pickupDesc') }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
const { t } = useI18n()
</script>
