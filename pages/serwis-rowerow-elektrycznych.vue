<script setup lang="ts">
definePageMeta({ layout: 'showroom' })
const { t } = useI18n()
const localePath = useLocalePath()
const copy = (key: string) => t('bikeService.' + key)
const site = 'https://evola-bikes.com'
const address = 'Tarnogajska 37, Wrocław'
const directions = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(address)
const url = computed(() => site + localePath('/serwis-rowerow-elektrycznych'))
const photo = { src: '/assets/kross-hero.webp', altKey: 'home.bikePhoto', width: 1448, height: 1086 }
const features = ['electrics', 'mechanics', 'quote']
const questions = ['cost', 'time', 'where']
const repairs = [
  { key: 'assist', icon: 'M13 2 4 14h7l-1 8 10-13h-7z' },
  { key: 'display', icon: 'M3 4h18v13H3zM8 21h8m-4-4v4M7 12l3-3 3 3 4-5' },
  { key: 'motor', icon: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM12 3v5m0 8v5M3 12h5m8 0h5' },
  { key: 'brakes', icon: 'M17 5a9 9 0 1 0 2 12M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM18 7h4v8h-4z' },
  { key: 'chain', icon: 'M10 13a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l2-2' },
  { key: 'tyre', icon: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM18 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0ZM12 6v3' },
]
const message = (key: string) => 'https://t.me/evola_manager?text=' + encodeURIComponent(copy('message') + ' ' + copy(key))
const head = useLocaleHead({ addSeoAttributes: true })
const title = computed(() => copy('title') + ' | Evola Bikes')
useSeoMeta({
  title: () => title.value, description: () => copy('meta'),
  ogType: 'website', ogTitle: () => title.value, ogDescription: () => copy('meta'),
  ogUrl: () => url.value, ogImage: site + photo.src, twitterImage: site + photo.src,
})
useHead(() => ({
  ...head.value,
  script: [{
    key: 'bike-repair', type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org', '@type': 'Service', url: url.value,
      name: copy('title'), description: copy('summary'), areaServed: 'Wrocław',
      provider: {
        '@type': 'LocalBusiness', name: 'Evola Bikes', telephone: '+48789711631',
        openingHours: 'Mo-Sa 09:00-20:00', image: site + photo.src,
        address: { '@type': 'PostalAddress', streetAddress: 'Tarnogajska 37', addressLocality: 'Wrocław', addressCountry: 'PL' },
      },
    }),
  }],
}))
</script>

<template>
  <div class="contents">
    <HomeHero section-id="bike-service" badge-key="bikeService.link" title-key="bikeService.title"
      :features="features.map(copy)" :image="photo" />
    <a :href="directions" class="mt-6 py-2 text-sm font-semibold text-brand-accent hover:underline">{{ address }} <UiArrow /></a>
    <section class="w-full max-w-6xl py-12">
      <div class="mx-auto mb-8 max-w-2xl text-center">
        <h2 class="section-title">{{ copy('heading') }}</h2>
        <p class="mt-3 text-neutral-300">{{ copy('intro') }}</p>
      </div>
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <a v-for="repair in repairs" :key="repair.key" :href="message(repair.key)" target="_blank" rel="noopener noreferrer"
          class="group rounded-2xl border border-white/10 bg-brand-surface p-5 transition-colors hover:border-brand-accent focus-visible:outline-brand-accent">
          <div class="flex items-center justify-between text-brand-accent">
            <svg class="h-10 w-10 rounded-xl bg-brand-accent/10 p-2" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" aria-hidden="true"><path :d="repair.icon"/></svg>
            <span class="text-xl" aria-hidden="true"><UiArrow /></span>
          </div>
          <h3 class="mt-4 text-lg font-bold">{{ copy(repair.key) }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-neutral-300">{{ copy(repair.key + 'Text') }}</p>
          <span class="sr-only">{{ t('home.telegram') }}</span>
        </a>
      </div>
      <NuxtLink :to="localePath('/serwis-baterii')" class="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-brand-accent/30 bg-brand-surface p-5 font-semibold hover:border-brand-accent">
        <span>{{ copy('battery') }}</span>
        <span class="text-brand-accent">{{ t('batteriesService.link') }} <UiArrow /></span>
      </NuxtLink>
    </section>
    <section class="grid w-full max-w-6xl items-center gap-6 py-6 lg:grid-cols-[1.4fr_1fr]">
      <div>
        <h2 class="section-title">{{ copy('visit') }}</h2>
        <p class="mt-4 leading-relaxed text-neutral-300">{{ copy('visitText') }}</p>
      </div>
      <address class="rounded-2xl border border-white/10 bg-brand-surface p-6 not-italic">
        <strong class="text-xl">{{ address }}</strong>
        <p class="mt-2 text-sm text-neutral-300">{{ t('home.hours') }}</p>
        <a :href="directions" class="mt-4 inline-block font-semibold text-brand-accent hover:underline">{{ copy('directions') }} <UiArrow /></a>
      </address>
    </section>
    <FaqSection showroom namespace="bikeServiceFaq" :item-keys="questions" />
    <HomeContact :title="copy('quote')" :description="copy('summary')" />
  </div>
</template>
