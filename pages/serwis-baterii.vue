<script setup lang="ts">
definePageMeta({ layout: 'showroom' })
const { t } = useI18n()
const localePath = useLocalePath()
const site = 'https://evola-bikes.com'
const address = 'Tarnogajska 37, Wrocław'
const directions = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(address)
const copy = (key: string) => t('batteriesService.' + key)
const stats = ['Diag', 'Time', 'Warranty']
const repairs = computed(() => [
  { key: 'diag', price: copy('diag.price'), min: 50, max: undefined },
  { key: 'balancing', price: '120 zł', min: 120, max: 120 },
  { key: 'section', price: '300 zł', min: 300, max: 300 },
  { key: 'bmsRepair', price: copy('bmsRepair.price'), min: 200, max: undefined },
  { key: 'cellReplacement', price: '200–600 zł', min: 200, max: 600 },
  { key: 'reconditioning', price: copy('rebuildPrice'), min: 300, max: undefined },
])
const related = [
  { path: '/serwis-rowerow-elektrycznych', label: 'bikeService.link' },
  { path: '/batteries', label: 'home.batteries' },
  { path: '/', label: 'home.rental' },
  { path: '/conversion', label: 'home.conversion' },
]
const url = computed(() => site + localePath('/serwis-baterii'))
const head = useLocaleHead({ addSeoAttributes: true })
useSeoMeta({
  title: () => copy('metaTitle'), description: () => copy('metaDescription'),
  ogTitle: () => copy('metaTitle'), ogDescription: () => copy('metaDescription'),
  ogUrl: () => url.value, twitterImage: site + '/assets/battery-inside.webp', ogImage: site + '/assets/battery-inside.webp', ogType: 'website',
})
useHead(() => ({
  ...head.value,
  script: [{
    key: 'battery-repair', type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org', '@type': 'Service', url: url.value,
      name: copy('heroTitle'), description: copy('metaDescription'), areaServed: 'Wrocław',
      provider: { '@type': 'LocalBusiness', name: 'Evola Bikes', telephone: '+48789711631',
        address: { '@type': 'PostalAddress', streetAddress: 'Tarnogajska 37', addressLocality: 'Wrocław', addressCountry: 'PL' } },
      offers: repairs.value.map(r => ({
        '@type': 'Offer', name: copy(r.key + '.title'),
        priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'PLN', ...(r.min === r.max ? { price: r.min } : { minPrice: r.min, maxPrice: r.max }) },
      })),
    }),
  }],
}))
</script>

<template>
  <div class="contents">
    <HomeHero section-id="service" badge-key="batteriesService.kicker" title-key="batteriesService.heroTitle"
      :features="stats.map(key => copy('stat' + key + 'Label') + ' · ' + copy('stat' + key + 'Value'))">
      <template #visual>
        <PhotoImage src="/assets/battery-inside.webp" :alt="t('batteries.insideAlt')" width="1280" height="960"
          loading="eager" fetchpriority="high" class="mb-6 aspect-[4/3] w-full rounded-3xl object-cover sm:mb-0" />
      </template>
    </HomeHero>
    <section class="w-full max-w-6xl py-16">
      <div class="mb-8 text-center">
        <span class="section-label">{{ copy('servicesKicker') }}</span>
        <h2 class="section-title">{{ copy('servicesTitle') }}</h2>
        <p class="mx-auto mt-4 max-w-2xl text-neutral-300">{{ copy('heroSubtitle') }}</p>
      </div>
      <div class="grid gap-4 md:grid-cols-2">
        <article v-for="repair in repairs" :key="repair.key" class="rounded-2xl border border-white/10 bg-brand-surface p-6">
          <div class="flex flex-wrap items-baseline justify-between gap-2">
            <h3 class="text-xl font-bold">{{ copy(repair.key + '.title') }}</h3>
            <strong class="text-brand-accent">{{ repair.price }}</strong>
          </div>
          <p class="mt-3 text-sm leading-relaxed text-neutral-300">{{ copy(repair.key + '.description') }}</p>
        </article>
      </div>
    </section>
    <section class="w-full max-w-6xl text-center">
      <span class="section-label">{{ copy('processKicker') }}</span>
      <h2 class="section-title">{{ copy('processTitle') }}</h2>
      <ol class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="step in 4" :key="step" class="rounded-2xl border border-white/10 bg-brand-surface p-5">
          <span class="mx-auto grid h-10 w-10 place-items-center rounded-full bg-brand-accent font-bold">{{ step }}</span>
          <h3 class="my-3 font-bold">{{ copy('step' + step + 'Title') }}</h3>
          <p class="text-sm leading-relaxed text-neutral-300">{{ copy('step' + step + 'Desc') }}</p>
        </li>
      </ol>
      <a :href="directions" class="mt-5 inline-block py-3 font-semibold text-brand-accent hover:underline">{{ address }} <UiArrow /></a>
    </section>
    <FaqSection showroom namespace="batteriesServiceFaq" :item-keys="['imbalance','noCharge','repairLimit','cost','duration','symptoms','reconditioning','warranty']" />
    <nav class="grid w-full max-w-6xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <NuxtLink v-for="item in related" :key="item.path" :to="localePath(item.path)"
        class="flex justify-between rounded-xl border border-white/10 bg-brand-surface p-5 font-semibold hover:border-brand-accent">
        {{ t(item.label) }} <span aria-hidden="true" class="text-brand-accent"><UiArrow /></span>
      </NuxtLink>
    </nav>
    <HomeContact :title="copy('ctaTitle')" />
  </div>
</template>
