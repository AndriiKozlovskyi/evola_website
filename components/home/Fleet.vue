<template>
  <section class="w-full max-w-6xl mx-auto pt-28 pb-16" data-purpose="fleet-section" id="models">
    <div class="text-center max-w-2xl mx-auto mb-14">
      <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/25 text-brand-accent text-xs font-semibold uppercase tracking-wider mb-4">{{ t('home.fleet') }}</div>
      <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white mb-4">{{ t('home.fleetTitle') }}</h2>
      <p class="text-neutral-400 text-sm sm:text-base">{{ t('home.fleetIntro') }}</p>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <!-- Model 1 -->
      <div class="rounded-2xl bg-brand-surface border border-white/10 min-w-0 p-4 sm:p-6 flex flex-col justify-between hover:border-brand-accent/40 transition-colors">
        <div>
          <PhotoImage
            src="/assets/kross29.webp"
            :alt="t('home.city')"
            width="1448"
            height="1086"
            loading="lazy"
            class="mb-5 aspect-square w-full rounded-xl bg-[#211f20] object-contain"
          />
          <div class="flex flex-wrap gap-2 items-center justify-between mb-4">
            <span class="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-neutral-300">{{ t('home.city') }}</span>
            <span class="text-brand-accent font-bold text-sm sm:text-base">{{ t('home.startPrice', { price: bikes.city + batteries[20] }) }}<span class="ml-1 whitespace-nowrap text-xs font-normal text-neutral-400">{{ t('home.perWeekShort') }}</span></span>
          </div>
          <h3 class="text-xl font-bold text-white mb-2">{{ t('home.cityTitle') }}</h3>
          <ul class="specs mt-4 mb-6 text-sm text-neutral-300">
            <li class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3 border-b border-white/5">
              <span class="text-neutral-400">{{ t('home.range') }}</span>
              <span class="font-semibold text-white">{{ t('home.cityRange') }}</span>
            </li>
            <li class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3 border-b border-white/5">
              <span class="text-neutral-400">{{ t('home.battery') }}</span>
              <span class="font-semibold text-white">20 / 25 / 30 / 35 Ah</span>
            </li>
            <li class="equipment flex items-baseline justify-between gap-x-4 gap-y-1 py-3 border-b border-white/5">
              <span class="text-neutral-400">{{ t('home.equipment') }}</span>
              <span class="font-semibold text-white">{{ t('home.cityGear') }}</span>
            </li>
          </ul>
        </div>
        <a class="w-full inline-flex items-center justify-center px-5 py-3 rounded-xl bg-white/5 hover:bg-brand-accent border border-white/10 hover:border-brand-accent text-white font-semibold text-sm transition-all" href="#calculator" @click="emit('select', 'city')">{{ t('home.calculate') }}</a>
      </div>
      <!-- Model 2 (Featured) -->
      <div class="rounded-2xl bg-brand-surface border border-brand-accent/50 min-w-0 p-4 sm:p-6 flex flex-col justify-between shadow-xl shadow-brand-accent/5 relative">
        <div class="absolute -top-3 left-6 px-3 py-0.5 rounded-full bg-brand-accent text-white text-[11px] font-bold uppercase tracking-wider">{{ t('home.favourite') }}</div>
        <div>
          <PhotoImage
            src="/assets/giant26.webp"
            :alt="t('home.suspension')"
            width="1086"
            height="1448"
            loading="lazy"
            class="mb-5 aspect-square w-full rounded-xl bg-[#211f20] object-contain"
          />
          <div class="flex flex-wrap gap-2 items-center justify-between mb-4">
            <span class="px-3 py-1 rounded-full bg-brand-accent/15 border border-brand-accent/30 text-xs font-medium text-brand-accent">{{ t('home.suspension') }}</span>
            <span class="text-brand-accent font-bold text-sm sm:text-base">{{ t('home.startPrice', { price: bikes.suspension + batteries[20] }) }}<span class="ml-1 whitespace-nowrap text-xs font-normal text-neutral-400">{{ t('home.perWeekShort') }}</span></span>
          </div>
          <h3 class="text-xl font-bold text-white mb-2">{{ t('home.suspensionTitle') }}</h3>
          <ul class="specs mt-4 mb-6 text-sm text-neutral-300">
            <li class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3 border-b border-white/5">
              <span class="text-neutral-400">{{ t('home.range') }}</span>
              <span class="font-semibold text-white">{{ t('home.suspensionRange') }}</span>
            </li>
            <li class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3 border-b border-white/5">
              <span class="text-neutral-400">{{ t('home.battery') }}</span>
              <span class="font-semibold text-white">20 / 25 / 30 / 35 Ah</span>
            </li>
            <li class="equipment flex items-baseline justify-between gap-x-4 gap-y-1 py-3 border-b border-white/5">
              <span class="text-neutral-400">{{ t('home.equipment') }}</span>
              <span class="font-semibold text-white">{{ t('home.suspensionGear') }}</span>
            </li>
          </ul>
        </div>
        <a class="w-full inline-flex items-center justify-center px-5 py-3 rounded-xl bg-brand-accent hover:bg-brand-accentHover text-white font-semibold text-sm shadow-lg shadow-brand-accent/20 transition-all" href="#calculator" @click="emit('select', 'suspension')">{{ t('home.calculate') }}</a>
      </div>
    </div>
    <aside class="mt-6 flex flex-col gap-3 rounded-2xl border border-brand-accent/25 bg-brand-surface p-6 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h3 class="text-lg font-bold text-white">{{ t('home.rackTitle') }}</h3>
        <p class="mt-1 text-sm text-neutral-300">{{ t('home.rackDescription') }}</p>
      </div>
      <span class="shrink-0 text-lg font-bold text-brand-accent">{{ t('home.rackFee') }}</span>
    </aside>
  </section>
</template>

<script setup>
import { bikes, batteries } from '~/utils/rental'
const emit = defineEmits(['select'])
const { t } = useI18n()
</script>

<style scoped>
.specs {
  container-type: inline-size;
}

.equipment span:last-child {
  text-align: right;
}

@container (max-width: 24rem) {
  .equipment {
    flex-direction: column;
    align-items: flex-start;
  }

  .equipment span:last-child {
    text-align: left;
  }
}
</style>
