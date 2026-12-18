<script setup lang="ts">
import { rescueOffers as offers, rescueQuestions, mpkSource } from '~/utils/rescue.js'
definePageMeta({ layout: 'showroom' })
const { t } = useI18n()
const localePath = useLocalePath()
const head = useLocaleHead({ addSeoAttributes: true })
const copy = (key: string) => t('rescue.' + key)
const title = computed(() => copy('seoTitle') + ' | Evola Rescue 24/7')
const url = computed(() => 'https://evola-bikes.com' + localePath('/evola-rescue'))
useHead(() => ({
  ...head.value,
  script: [{
    key: 'rescue-service', type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org', '@type': 'Service',
      name: 'Evola Rescue', url: url.value, description: copy('meta'),
      hoursAvailable: { '@type': 'OpeningHoursSpecification', opens: '00:00', closes: '23:59' },
      areaServed: { '@type': 'City', name: 'Wrocław' },
      provider: { '@type': 'LocalBusiness', '@id': 'https://evola-bikes.com/#business', name: 'Evola Bikes', telephone: '+48718808378' },
      offers: offers.map(({ key, price }) => ({
        '@type': 'Offer', name: copy(key), description: copy(key + 'Text'),
        priceSpecification: { '@type': 'PriceSpecification', minPrice: price, priceCurrency: 'PLN' },
      })),
    }),
  }],
}))
useSeoMeta({
  title: () => title.value, description: () => copy('meta'),
  ogTitle: () => title.value, ogDescription: () => copy('meta'),
  ogUrl: () => url.value,
})
</script>

<template>
  <div class="w-full max-w-6xl">
    <section class="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-16 lg:py-12">
      <div>
        <span class="section-label">Evola Rescue 24/7 · Wrocław</span>
        <h1 class="text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">{{ copy('title') }}</h1>
        <p class="mt-5 text-lg leading-relaxed text-neutral-300">{{ copy('intro') }}</p>
        <div class="mt-7 flex flex-wrap gap-3 text-center font-bold [&>a]:grow">
          <a href="tel:+48718808378" class="rounded-xl bg-brand-accent px-6 py-4 hover:bg-brand-accentHover">{{ copy('call') }} · <span class="whitespace-nowrap">+48 718 808 378</span></a>
          <a href="https://t.me/evola_manager" class="rounded-xl border border-white/20 px-6 py-4 hover:border-brand-accent">{{ copy('chat') }}</a>
        </div>
      </div>
      <div class="divide-y divide-white/10 rounded-3xl border border-white/10 bg-brand-surface px-6">
        <article v-for="offer in offers" :key="offer.key" class="py-6">
          <h2 class="text-lg font-bold">{{ copy(offer.key) }}</h2>
          <p class="mt-2 text-3xl font-extrabold text-brand-accent">{{ copy('from') }} {{ offer.price }} zł</p>
          <p class="mt-3 leading-relaxed text-neutral-300">{{ copy(offer.key + 'Text') }}</p>
        </article>
      </div>
    </section>
    <section id="mpk" class="mt-10 rounded-2xl border border-white/10 bg-brand-surface p-6 sm:p-8">
      <h2 class="section-title">{{ copy('mpkTitle') }}</h2>
      <p class="mt-4 max-w-3xl leading-relaxed text-neutral-300">{{ copy('mpkText') }}</p>
      <p class="mt-3 max-w-3xl leading-relaxed">{{ copy('mpkPickup') }}</p>
      <div class="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        <a href="https://t.me/evola_manager" class="font-bold text-brand-accent">{{ copy('chat') }} <UiArrow /></a>
        <a :href="mpkSource" class="text-sm text-neutral-300 underline underline-offset-4">{{ copy('mpkSource') }}</a>
      </div>
    </section>
    <section class="mt-10 border-t border-white/10 pt-8">
      <h2 class="section-title">{{ copy('how') }}</h2>
      <p class="mt-4 max-w-3xl leading-relaxed text-neutral-300">{{ copy('instructions') }}</p>
      <h3 class="mt-6 text-lg font-bold">{{ copy('details') }}</h3>
      <p class="mt-2 max-w-3xl leading-relaxed text-neutral-300">{{ copy('detailsText') }}</p>
      <NuxtLink class="mt-6 inline-block font-semibold text-brand-accent" :to="localePath('/serwis-rowerow-elektrycznych') + '#express'">{{ t('bikeService.locations') }} <UiArrow /></NuxtLink>
    </section>
    <FaqSection id="faq" showroom namespace="rescueFaq" :item-keys="rescueQuestions" class="mx-auto" />
  </div>
</template>
