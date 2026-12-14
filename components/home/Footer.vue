<template>
  <footer class="w-full border-t border-white/10 bg-[#100e0f] py-12 px-6" data-purpose="main-footer">
    <div class="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
      <div>
        <a class="flex items-center gap-3 mb-3" :href="mainPath(locale)">
          <img src="/evola.svg" alt="" class="w-8 h-8 rounded-full group-hover:scale-105 transition-transform" />
          <span class="text-base font-extrabold tracking-wider uppercase italic text-white">
            EVOLA <span class="text-brand-accent">BIKES</span>
          </span>
        </a>
        <a href="https://www.google.com/maps/dir/?api=1&amp;destination=Tarnogajska+37+Wroclaw" class="mb-1 block text-sm hover:underline">Tarnogajska 37, Wrocław</a>
        <p class="text-xs text-neutral-400">{{ t('home.hours') }}</p>
      </div>
      <div class="flex flex-wrap items-center gap-6 text-sm text-neutral-400">
        <NuxtLink v-if="locale === 'ru'" to="/blog" class="hover:text-white">Блог</NuxtLink>
        <NuxtLink class="hover:text-white transition-colors" :to="localePath('/serwis-rowerow-elektrycznych')">{{ t('bikeService.link') }}</NuxtLink>
        <NuxtLink class="hover:text-white transition-colors" :to="localePath('/serwis-baterii')">{{ t('batteriesService.link') }}</NuxtLink>
        <a class="hover:text-white transition-colors" :href="localePath('/') + '#rent'">{{ t('home.rental') }}</a>
        <a class="hover:text-white transition-colors" :href="localePath('/') + '#models'">{{ t('home.models') }}</a>
        <a class="hover:text-white transition-colors" :href="localePath('/') + '#batteries'">{{ t('home.benefits') }}</a>
        <a class="hover:text-white transition-colors" :href="localePath('/conversion') + '#works'">{{ t('conversionPage.galleryKicker') }}</a>
        <a class="hover:text-white transition-colors" :href="localePath('/') + '#calculator'">{{ t('home.pricing') }}</a>
      </div>
      <p class="text-xs text-neutral-500">{{ t('home.copyright') }}</p>
      <a href="https://evolatec.pl" target="_blank" rel="noopener noreferrer" class="inline-flex w-[168px] shrink-0 items-center gap-3 rounded-xl border border-brand-accent/30 bg-brand-accent/10 px-4 py-2.5 text-left text-white transition-colors hover:border-brand-accent/60 hover:bg-brand-accent/15">
        <img src="https://evolatec.pl/.netlify/images?w=96&amp;h=96&amp;q=80&amp;url=%2Flogo.webp" alt="Evolatec logo" width="36" height="36" loading="lazy" class="h-9 w-9 shrink-0 rounded-lg object-contain" />
        <span class="whitespace-nowrap"><span class="block text-[10px] font-medium uppercase text-neutral-400">Powered by</span><span class="block text-base font-bold text-brand-accent">Evolatec</span></span>
      </a>
    </div>
  </footer>
</template>

<script setup>
const localePath = useLocalePath()
const { t, locale } = useI18n()
</script>
