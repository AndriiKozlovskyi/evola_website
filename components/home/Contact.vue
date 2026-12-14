<template>
  <section class="w-full max-w-5xl mx-auto pt-12 pb-8" data-purpose="final-cta-section">
    <div class="rounded-3xl bg-brand-surface border border-brand-accent/30 p-8 sm:p-12 text-center shadow-2xl shadow-black/50">
      <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white mb-4">{{ title || t('home.ctaTitle') }}</h2>
      <p v-if="description" class="text-neutral-400 text-sm sm:text-base max-w-xl mx-auto mb-8">{{ description }}</p>
      <div class="mx-auto grid max-w-xs grid-cols-1 auto-rows-fr gap-4 sm:max-w-xl sm:grid-cols-2">
        <a class="inline-flex items-center justify-center gap-2.5 px-3 py-3.5 rounded-xl bg-brand-accent hover:bg-brand-accentHover text-white font-semibold text-base shadow-lg shadow-brand-accent/25 transition-all hover:-translate-y-0.5" href="tel:+48789711631">
          <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" stroke-linecap="round" stroke-linejoin="round"></path>
          </svg>
          <span translate="no" class="notranslate">+48 789 711 631</span>
        </a>
        <a class="inline-flex items-center justify-center gap-2.5 px-3 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold text-base transition-all hover:-translate-y-0.5" href="https://t.me/evola_manager" rel="noopener noreferrer" target="_blank">
          <svg class="w-5 h-5 shrink-0 text-neutral-300" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" stroke-linecap="round" stroke-linejoin="round"></path>
          </svg>
          <span>{{ t('home.telegram') }}</span>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({ title: String, description: String })
const { t } = useI18n()
</script>
