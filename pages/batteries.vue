<template>
  <div class="contents">
    <HomeHero
      section-id="battery-hero" badge-key="batteries.kicker" title-key="batteries.title"
      :features="['rental', 'sale', 'custom', 'wholesale', 'warranty'].map(key => t(`batteries.hero.${key}`))"
    >
      <template #visual>
        <div class="relative mx-auto mb-6 aspect-[2/1] [&:has(.photo-loading)_.decal]:invisible w-full max-w-lg sm:mb-0">
          <PhotoImage src="/assets/battery_hero1.webp" :alt="t('batteries.kicker')" width="420" height="420"
            loading="eager" fetchpriority="high" class="h-full w-full object-cover" />
          <img src="/assets/evola-decal.webp" alt="EVOLA" width="256" height="256"
            class="decal absolute left-[57%] top-[54%] w-[18%] -translate-x-1/2 -translate-y-1/2" />
        </div>
      </template>
    </HomeHero>
    <section id="battery-prices" class="w-full max-w-6xl pt-20 pb-12 lg:pt-28">
      <div class="mx-auto mb-12 max-w-2xl text-center">
        <span class="section-label">{{ t('batteries.kicker') }}</span>
        <h2 class="section-title">{{ t('batteries.sectionTitle') }}</h2>
        <p class="mt-4 text-sm leading-relaxed text-neutral-400 sm:text-base">{{ t('batteries.serviceNote') }}</p>
      </div>
      <div class="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <article
          v-for="b in batteryData" :key="b.key"
          class="relative flex min-w-0 flex-col rounded-2xl border bg-brand-surface p-5"
          :class="b.key === 'b30' ? 'border-brand-accent/50' : 'border-white/10'"
        >
          <span v-if="b.key === 'b30'" class="absolute -top-3 left-5 rounded-full bg-brand-accent px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
            {{ t('batteries.b30.badge') }}
          </span>
          <div class="flex items-center gap-4 py-2">
            <svg translate="no" class="notranslate h-14 w-8 shrink-0 text-brand-accent" viewBox="0 0 32 56" fill="none" aria-hidden="true">
              <rect x="11" width="10" height="4" rx="1" fill="currentColor"/>
              <rect x="2" y="5" width="28" height="49" rx="5" stroke="currentColor" stroke-width="2"/>
              <rect x="6" :y="50 - b.segments * 10" width="20" :height="b.segments * 10" rx="2" fill="currentColor"/>
            </svg>
            <div>
              <h3 class="text-3xl font-bold tracking-tight">{{ t(`batteries.${b.key}.label`) }}</h3>
              <p class="mt-1 text-sm text-neutral-300">48 V · ~{{ b.rangeEst }} km</p>
            </div>
          </div>
          <p class="mb-5 mt-3 flex-1 text-sm leading-relaxed text-neutral-400">{{ t(`batteries.${b.key}.desc`) }}</p>
          <div v-for="offer in offers" :key="offer.type" class="border-t border-white/10 py-4 last:pb-0">
            <div class="mb-3 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
              <span class="text-xs text-neutral-400">{{ t(offer.label) }}</span>
              <strong class="text-sm tabular-nums">{{ t(`batteries.${b.key}.${offer.type}Price`) }}</strong>
            </div>
            <a
              href="tel:+48718808378"
              :aria-label="t(offer.button) + ' ' + t(`batteries.${b.key}.label`)"
              class="block rounded-xl border py-3 text-center text-sm font-semibold transition-colors"
              :class="offer.type === 'rent' && b.key === 'b30'
                ? 'border-transparent bg-brand-accent hover:bg-brand-accentHover'
                : 'border-white/10 bg-white/5 hover:border-brand-accent hover:bg-brand-accent'"
            >{{ t(offer.button) }}</a>
          </div>
        </article>
      </div>
      <ul class="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-neutral-300">
        <li v-for="tag in serviceTags" :key="tag.text" class="flex items-center gap-2">
          <span class="text-brand-accent" aria-hidden="true">✓</span>{{ tag.text }}
        </li>
      </ul>
    </section>

    <NuxtLink :to="localePath('/serwis-baterii')" class="group mb-5 flex w-full max-w-6xl items-center justify-between gap-5 rounded-2xl border border-white/10 bg-brand-surface p-6 hover:border-brand-accent">
      <div>
        <h2 class="text-xl font-bold">{{ t('batteriesService.ctaTitle') }}</h2>
        <p class="mt-2 text-sm text-neutral-300">{{ t('batteriesService.heroSubtitle') }}</p>
        <span class="mt-3 block font-semibold text-brand-accent">{{ t('batteriesService.link') }} <UiArrow /></span>
      </div>
    </NuxtLink>
    <section id="wholesale" class="flex w-full max-w-6xl flex-col gap-5 rounded-2xl border border-brand-accent/30 bg-brand-surface p-5 sm:p-6 md:flex-row md:items-center md:justify-between">
      <div class="max-w-2xl">
        <h2 class="text-xl font-bold tracking-tight sm:text-2xl">{{ t('batteries.bulk.title') }}</h2>
        <p class="mt-2 text-sm leading-relaxed text-neutral-300">{{ t('batteries.bulk.description') }}</p>
      </div>
      <a
        href="https://t.me/evola_manager" target="_blank" rel="noopener noreferrer"
        class="rounded-xl bg-brand-accent px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-brand-accentHover md:shrink-0"
      >{{ t('batteries.bulk.action') }} <span aria-hidden="true"><UiArrow /></span></a>
    </section>

    <section id="battery-benefits" class="w-full max-w-6xl py-12">
      <div class="mx-auto mb-10 max-w-2xl text-center">
        <span class="section-label">{{ t('batteries.advantages.title') }}</span>
        <h2 class="section-title">{{ t('batteries.rangeTitle') }}</h2>
      </div>
      <div class="grid items-center gap-6 lg:grid-cols-2">
        <div class="relative overflow-hidden rounded-2xl border border-white/10 bg-brand-surface">
          <PhotoImage src="/assets/battery-inside.webp" :alt="t('batteries.insideAlt')" width="1280" height="960" loading="lazy" class="h-auto w-full" />
          <span translate="no" class="notranslate absolute left-4 top-4 rounded-full border border-white/15 bg-black/75 px-3 py-1 text-xs font-semibold text-white">Smart BMS</span>
        </div>
        <ul class="divide-y divide-white/10">
          <li v-for="adv in advantageList" :key="adv.key" class="flex items-center gap-4 py-4">
            <span class="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-brand-accent/25 bg-brand-accent/10 text-brand-accent">
              <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path :d="adv.iconPath" />
              </svg>
            </span>
            <div>
              <h3 class="font-semibold">{{ t(`batteries.advantages.${adv.key}`) }}</h3>
              <p class="mt-1 text-sm text-neutral-400">{{ adv.note }}</p>
            </div>
          </li>
        </ul>
      </div>
      <p class="mt-6 text-center text-sm text-neutral-400">{{ t('batteries.rangeNote') }}</p>
      <NuxtLink :to="localePath('/evola-rescue') + '#mpk'" class="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-brand-surface p-5 hover:border-brand-accent">
        <span>{{ t('rescueFaq.items.battery.question') }}</span>
        <span class="font-bold text-brand-accent">Evola Rescue 24/7 <UiArrow /></span>
      </NuxtLink>
    </section>

    <FaqSection showroom namespace="batteriesFaq" :item-keys="['sizes','standalone','serviceInBattery','warranty','minTerm','range']" />
    <HomeContact :title="t('batteries.ctaTitle')" :description="t('batteries.description')" />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { batteryCatalog as batterySchema } from '~/utils/batteryCatalog'
import FaqSection from '@/components/FaqSection.vue'

const localePath = useLocalePath()
const { t, locale } = useI18n()

definePageMeta({ layout: 'showroom' })
const i18nHead = useLocaleHead({ addSeoAttributes: true })

useHead({
  htmlAttrs: computed(() => i18nHead.value.htmlAttrs),
  link: computed(() => i18nHead.value.link),
  meta: computed(() => i18nHead.value.meta),
})

const offers = [
  { type: 'rent', label: 'batteries.statRent', button: 'batteries.rentButton' },
  { type: 'buy', label: 'batteries.statBuy', button: 'batteries.buyButton' },
]

const batteryData = [
  { key: 'b22', segments: 1, rangeEst: 50 },
  { key: 'b25', segments: 2, rangeEst: 65 },
  { key: 'b30', segments: 3, rangeEst: 85 },
  { key: 'b35', segments: 4, rangeEst: 100 },
]

const serviceTags = computed(() => [
  { text: t('batteries.advantages.service') },
  { text: t('batteries.advantages.warranty') },
  { text: locale.value === 'ru' ? 'Мин. 1 неделя' : locale.value === 'pl' ? 'Min. 1 tydzień' : 'Min. 1 week' },
  { text: locale.value === 'ru' ? 'Договор аренды' : locale.value === 'pl' ? 'Umowa wynajmu' : 'Rental contract' },
])


const advantageList = computed(() => {
  const noteWarranty = locale.value === 'ru' ? 'На все аккумуляторы при покупке' : locale.value === 'pl' ? 'Na wszystkie akumulatory przy zakupie' : 'On all batteries when purchased'
  const noteService = locale.value === 'ru' ? 'Диагностика и обслуживание' : locale.value === 'pl' ? 'Diagnostyka i obsługa techniczna' : 'Diagnostics and maintenance'
  const noteCells = 'Smart BMS'
  const noteTemp = locale.value === 'ru' ? 'Защита от перегрева' : locale.value === 'pl' ? 'Ochrona przed przegrzaniem' : 'Overheating protection'
  const noteBT = locale.value === 'ru' ? 'iOS и Android' : locale.value === 'pl' ? 'iOS i Android' : 'iOS and Android'
  return [
    { key: 'warranty', iconPath: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', note: noteWarranty },
    { key: 'service', iconPath: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z', note: noteService },
    { key: 'cells', iconPath: 'M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18', note: noteCells },
    { key: 'temperature', iconPath: 'M14 13.5V5a3 3 0 0 0-6 0v8.5a5 5 0 1 0 6 0ZM11 8v9', note: noteTemp },
    { key: 'monitoring', iconPath: 'M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.14 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0', note: noteBT },
  ]
})

const pageTitle = computed(() => t('batteries.title'))
const pageDesc = computed(() => t('batteries.description'))


useSeoMeta({
  title: () => t('batteries.title'),
  description: () => t('batteries.description'),
  ogTitle: () => t('batteries.title'),
  ogDescription: () => t('batteries.description'),
  ogUrl: () => 'https://evola-bikes.com' + localePath('/batteries'),
  twitterImage: 'https://evola-bikes.com/assets/battery_hero1.webp',
  ogImage: 'https://evola-bikes.com/assets/battery_hero1.webp',
  twitterCard: 'summary_large_image',
})

useHead(() => ({
  script: [
    {
      key: 'batteries-itemlist-ld',
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: pageTitle.value,
        description: pageDesc.value,
        url: 'https://evola-bikes.com' + localePath('/batteries'),
        itemListElement: batterySchema.map((b, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'Product',
            name: `E-bike Battery ${b.capacity} – EVOLA`,
            brand: { '@type': 'Brand', name: 'EVOLA' },
            description: t(`batteries.${b.key}.desc`),
            offers: [
              {
                '@type': 'Offer',
                name: 'Purchase',
                price: String(b.buyPrice),
                priceCurrency: 'PLN',
                itemCondition: 'https://schema.org/NewCondition',
                seller: { '@type': 'LocalBusiness', name: 'EVOLA', url: 'https://evola-bikes.com', telephone: '+48718808378' }
              },
              {
                '@type': 'Offer',
                name: 'Weekly Rental',
                price: String(b.rentPrice),
                priceCurrency: 'PLN',
                priceSpecification: {
                  '@type': 'UnitPriceSpecification',
                  price: String(b.rentPrice),
                  priceCurrency: 'PLN',
                  referenceQuantity: { '@type': 'QuantitativeValue', value: '1', unitCode: 'WEE' }
                }
              }
            ]
          }
        }))
      })
    }
  ]
}))
</script>
