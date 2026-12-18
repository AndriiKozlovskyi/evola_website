<template>
  <section class="w-full max-w-6xl mx-auto flex flex-col items-center text-center sm:grid sm:grid-cols-1 sm:gap-8 lg:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] lg:gap-6" data-purpose="hero-content" :id="sectionId">
    <div class="contents sm:flex sm:flex-col sm:items-center lg:items-start lg:text-left">
      <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-accent/10 border border-brand-accent/30 text-brand-accent text-xs font-semibold tracking-wider uppercase mb-6" data-purpose="hero-badge">
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
          <path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round"></path>
        </svg>
        <span>{{ t(badgeKey) }}</span>
      </div>
      <h1 class="text-3xl sm:text-4xl lg:text-[2.625rem] xl:text-5xl lg:leading-[1.1] lg:tracking-tight font-bold tracking-tight text-white max-w-3xl leading-tight mb-5 sm:mb-8" data-purpose="hero-headline">{{ t(titleKey) }}</h1>
      <ul v-if="features?.length > 3" class="order-1 mb-8 grid w-full gap-3 text-left text-sm text-neutral-300 sm:order-none sm:w-auto sm:text-base" data-purpose="hero-features">
        <li v-for="feature in features" :key="feature" class="flex items-start gap-2.5">
          <svg class="mt-0.5 h-4 w-4 shrink-0 text-brand-accent sm:mt-1" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>{{ feature }}</span>
        </li>
      </ul>
      <div v-else class="order-1 sm:order-none grid grid-cols-3 lg:grid-cols-1 gap-2 sm:gap-6 lg:gap-3 w-full max-w-3xl mb-8" data-purpose="hero-features">
        <!-- Feature 1 -->
        <div class="flex min-w-0 flex-col items-center gap-1.5 px-1 py-2.5 rounded-xl bg-brand-surface border border-white/5 text-xs [overflow-wrap:anywhere] sm:flex-row sm:justify-center sm:gap-2.5 sm:px-4 sm:text-sm text-neutral-300 lg:justify-start lg:border-0 lg:bg-transparent lg:p-0 lg:text-base">
          <svg class="w-4 h-4 text-brand-accent shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M13 10V3L4 14h7v7l9-11h-7z" stroke-linecap="round" stroke-linejoin="round"></path>
          </svg>
          <span>{{ features?.[0] ?? t('home.fullSuspension') }}</span>
        </div>
        <!-- Feature 2 -->
        <div class="flex min-w-0 flex-col items-center gap-1.5 px-1 py-2.5 rounded-xl bg-brand-surface border border-white/5 text-xs [overflow-wrap:anywhere] sm:flex-row sm:justify-center sm:gap-2.5 sm:px-4 sm:text-sm text-neutral-300 lg:justify-start lg:border-0 lg:bg-transparent lg:p-0 lg:text-base">
          <svg class="w-4 h-4 text-brand-accent shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke-linecap="round" stroke-linejoin="round"></path>
          </svg>
          <span>{{ features?.[1] ?? t('home.hardtails') }}</span>
        </div>
        <!-- Feature 3 -->
        <div class="flex min-w-0 flex-col items-center gap-1.5 px-1 py-2.5 rounded-xl bg-brand-surface border border-white/5 text-xs [overflow-wrap:anywhere] sm:flex-row sm:justify-center sm:gap-2.5 sm:px-4 sm:text-sm text-neutral-300 lg:justify-start lg:border-0 lg:bg-transparent lg:p-0 lg:text-base">
          <svg class="w-4 h-4 text-brand-accent shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" stroke-linecap="round" stroke-linejoin="round"></path>
            <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" stroke-linecap="round" stroke-linejoin="round"></path>
          </svg>
          <span>{{ features?.[2] ?? t('home.freeService') }}</span>
        </div>
      </div>
      <div class="order-2 sm:order-none flex flex-wrap items-center justify-center gap-4 lg:justify-start" data-purpose="hero-cta-group">
        <a class="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-brand-accent hover:bg-brand-accentHover text-white font-semibold text-base transition-all hover:-translate-y-0.5" href="tel:+48718808378">
          <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" stroke-linecap="round" stroke-linejoin="round"></path>
          </svg>
          <span>{{ t('home.call') }}</span>
        </a>
        <a class="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold text-base transition-all hover:-translate-y-0.5" href="https://t.me/evola_manager" rel="noopener noreferrer" target="_blank">
          <svg class="w-5 h-5 shrink-0 text-neutral-300" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" stroke-linecap="round" stroke-linejoin="round"></path>
          </svg>
          <span class="notranslate" translate="no">Telegram</span>
        </a>
      </div>
    </div>
    <slot name="visual">
      <PhotoImage
        :src="image.src"
        :alt="t(image.altKey)"
        :width="image.width"
        :height="image.height"
        loading="eager" fetchpriority="high"
        class="mx-auto mb-6 h-auto w-full max-w-3xl sm:mb-0"
        :class="sectionId === 'rent' || sectionId === 'bike-service' ? 'rounded-3xl' : 'hero-bike'"
      />
    </slot>
  </section>
</template>

<script setup>
defineProps({
  sectionId: { type: String, default: 'rent' },
  badgeKey: { type: String, default: 'home.heroBadge' },
  titleKey: { type: String, default: 'home.title' },
  features: Array,
  image: {
    type: Object,
    default: () => ({ src: '/assets/kross-hero.webp', altKey: 'home.bikePhoto', width: 1448, height: 1086 }),
  },
})
const { t } = useI18n()
</script>

<style scoped>
.hero-bike {
  --side-fade: linear-gradient(to right,
    transparent, rgb(0 0 0 / 15%) 6%, rgb(0 0 0 / 85%) 22%, black 32%,
    black 70%, rgb(0 0 0 / 85%) 80%, rgb(0 0 0 / 15%) 95%, transparent
  );
  -webkit-mask-image: var(--side-fade);
  mask-image: var(--side-fade);
}
</style>
