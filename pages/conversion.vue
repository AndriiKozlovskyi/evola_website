<template>
  <div class="contents">

    <HomeHero
      section-id="conversion" badge-key="conversionPage.kicker" title-key="conversionPage.heroTitle"
      :features="[t('conversionPage.statPriceValue'), t('conversionPage.statTimeValue'), t('conversionPage.statWarrantyLabel') + ' ' + t('conversionPage.statWarrantyValue')]"
      :image="{ src: '/assets/studio-bike1.webp', altKey: 'conversionPage.imageAltGiant', width: 1448, height: 1086 }"
    />
    <p class="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-neutral-300 sm:text-base">{{ t('conversionPage.heroSubtitle') }}</p>
    <div class="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-semibold text-brand-accent">
      <a href="#conversion-calculator" class="hover:underline">{{ t('home.calculate') }} <UiArrow direction="down" /></a>
      <a href="#works" class="hover:underline">{{ t('conversionPage.galleryKicker') }} <UiArrow direction="down" /></a>
    </div>

    <section id="conversion-calculator" class="w-full max-w-6xl pt-12" aria-labelledby="calc-heading">
      <h2 id="calc-heading" class="section-title mb-7 text-center">{{ calc('title') }}</h2>
      <div class="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <div class="panel min-w-0 space-y-6 border-white/10">
          <fieldset>
            <legend class="mb-3 font-semibold">{{ calc('kit') }}</legend>
            <div class="grid grid-cols-3 gap-2 sm:gap-3">
              <label v-for="kit in conversionKits" :key="kit.name" class="cursor-pointer">
                <input v-model="kitName" class="peer sr-only" type="radio" name="conversion-kit" :value="kit.name" />
                <span class="flex h-full flex-col items-center rounded-xl border border-white/10 px-1 py-4 text-center peer-checked:border-brand-accent peer-checked:bg-brand-accent/10 peer-focus-visible:ring-2 peer-focus-visible:ring-white">
                  <strong class="text-base sm:text-xl">{{ kit.name }}</strong>
                  <span class="my-2 flex flex-col text-[11px] text-neutral-300 sm:flex-row sm:gap-2 sm:text-sm">
                    <span>{{ kit.voltage }} V</span><span>{{ kit.power }}</span>
                  </span>
                  <strong class="text-xs text-brand-accent sm:text-base">{{ kit.price }} zł</strong>
                </span>
              </label>
            </div>
          </fieldset>
          <fieldset class="border-t border-white/10">
            <legend class="pr-3 font-semibold">{{ t('home.battery') }} · {{ selectedKit.voltage }} V</legend>
            <div class="mt-3 grid grid-cols-2 gap-2" :class="{ 'sm:grid-cols-5': selectedKit.voltage === 48 }">
              <label v-for="option in batteryOptions" :key="option.key" class="cursor-pointer">
                <input v-model="batteryKey" class="peer sr-only" type="radio" name="conversion-battery" :value="option.key" />
                <span class="flex h-full flex-col items-center justify-center gap-1 rounded-xl border border-white/10 px-1 py-3 text-center text-xs peer-checked:border-brand-accent peer-checked:bg-brand-accent/10 peer-focus-visible:ring-2 peer-focus-visible:ring-white sm:text-sm">
                  <strong>{{ option.label }}</strong>
                  <span class="text-neutral-300">{{ option.price }}</span>
                </span>
              </label>
            </div>
          </fieldset>
          <p class="text-sm text-neutral-400">{{ calc('custom') }}</p>
        </div>
        <div class="panel flex flex-col border-brand-accent/40">
          <div aria-live="polite" aria-atomic="true" class="flex-1">
            <p class="text-sm text-neutral-300">{{ calc('total') }}</p>
            <p class="mt-2 text-4xl font-bold tabular-nums text-brand-accent">{{ total ?? selectedKit.price }} zł</p>
            <p v-if="total === null" class="mt-2 text-sm">{{ calc('quote') }}</p>
            <dl class="my-5 space-y-3 border-t border-white/10 pt-4 text-sm">
              <div class="flex justify-between gap-2"><dt>{{ selectedKit.name }} · {{ calc('included') }}</dt><dd class="shrink-0">{{ selectedKit.price }} zł</dd></div>
              <div class="flex justify-between gap-2"><dt>{{ selectedBattery.label }}</dt><dd class="shrink-0">{{ selectedBattery.price }}</dd></div>
            </dl>
          </div>
          <a :href="telegramQuote" target="_blank" rel="noopener noreferrer"
            class="rounded-xl bg-brand-accent px-3 py-4 text-center text-sm font-bold hover:bg-brand-accentHover">{{ t('home.telegram') }} <UiArrow /></a>
        </div>
      </div>
    </section>

    <section class="block-section">
      <div class="intro">
        <span class="section-label">{{ t('conversionPage.servicesKicker') }}</span>
        <h2 class="section-title">{{ t('conversionPage.servicesTitle') }}</h2>
      </div>
      <div class="grid gap-6 md:grid-cols-2">
        <article v-for="service in services" :key="service.titleKey" class="panel relative flex flex-col"
          :class="service.accent ? 'border-brand-accent/50' : 'border-white/10'">
          <span v-if="service.badgeKey" class="absolute -top-3 left-5 rounded-full bg-brand-accent px-3 py-1 text-[11px] font-bold uppercase tracking-wider">{{ t(service.badgeKey) }}</span>
          <div class="flex flex-wrap items-baseline justify-between gap-2">
            <h3 class="text-xl font-bold">{{ t(service.titleKey) }}</h3>
            <strong class="text-brand-accent">{{ t(service.priceKey) }}</strong>
          </div>
          <p class="mt-3 text-sm leading-relaxed text-neutral-400">{{ t(service.descKey) }}</p>
          <ul class="checklist mt-5 border-t border-white/10 pt-5">
            <li v-for="key in service.featureKeys" :key="key">{{ t(key) }}</li>
          </ul>
        </article>
      </div>
    </section>

    <ConversionGallery />

    <section class="block-section">
      <div class="intro">
        <span class="section-label">{{ t('conversionPage.techKicker') }}</span>
        <h2 class="section-title">{{ t('conversionPage.techTitle') }}</h2>
      </div>
      <div class="grid items-center gap-8 lg:grid-cols-2">
        <PhotoImage src="/assets/studio-bic.webp" width="1421" height="1107" loading="lazy"
          :alt="t('conversionPage.motorsTitle')" class="mx-auto h-auto w-full max-w-xl rounded-2xl" />
        <div>
          <h3 class="mb-5 text-xl font-bold">{{ t('conversionPage.motorsTitle') }}</h3>
          <div v-for="motor in motors" :key="motor.nameKey" class="border-t border-white/10 py-4">
            <h4 class="font-bold text-brand-accent">{{ t(motor.nameKey) }}</h4>
            <p class="my-3 text-sm leading-relaxed text-neutral-400">{{ t(motor.descKey) }}</p>
            <ul class="checklist"><li v-for="key in motor.proKeys" :key="key">{{ t(key) }}</li></ul>
          </div>
        </div>
      </div>
      <div class="mt-8 grid gap-6 md:grid-cols-2">
        <article class="panel border-white/10">
          <h3 class="mb-4 text-xl font-bold">{{ t('conversionPage.batteriesTitle') }}</h3>
          <ul class="checklist"><li v-for="key in battSpecs" :key="key">{{ t(key) }}</li></ul>
          <NuxtLink class="mt-5 inline-block text-sm font-semibold text-brand-accent hover:underline" :to="localePath('/batteries')">{{ t('home.batteries') }} <UiArrow direction="right" /></NuxtLink>
          <NuxtLink class="ml-4 mt-5 inline-block text-sm font-semibold text-brand-accent hover:underline" :to="localePath('/serwis-baterii')">{{ t('batteriesService.link') }} <UiArrow /></NuxtLink>
        </article>
        <article class="panel border-white/10">
          <h3 class="text-xl font-bold">{{ t('conversionPage.suitableTitle') }}</h3>
          <p class="my-4 text-sm leading-relaxed text-neutral-400">{{ t('conversionPage.suitableDesc') }}</p>
          <ul class="checklist"><li v-for="key in suitableItems" :key="key">{{ t(key) }}</li></ul>
        </article>
      </div>
    </section>

    <section class="block-section">
      <div class="intro">
        <span class="section-label">{{ t('conversionPage.processKicker') }}</span>
        <h2 class="section-title">{{ t('conversionPage.processTitle') }}</h2>
      </div>
      <ol class="grid gap-9 lg:grid-cols-4">
        <li v-for="(step, i) in processSteps" :key="step.titleKey" class="panel relative border-white/10 text-center">
          <span class="mx-auto mb-4 grid h-10 w-10 place-items-center rounded-full bg-brand-accent font-bold">{{ i + 1 }}</span>
          <h3 class="text-lg font-bold">{{ t(step.titleKey) }}</h3>
          <p class="mt-2 text-sm text-neutral-400">{{ t(step.descKey) }}</p>
          <span v-if="i < processSteps.length - 1" aria-hidden="true" class="absolute -bottom-8 left-1/2 -translate-x-1/2 rotate-90 text-xl text-brand-accent lg:-right-7 lg:bottom-auto lg:left-auto lg:top-1/2 lg:translate-x-0 lg:-translate-y-1/2 lg:rotate-0"><UiArrow direction="right" /></span>
        </li>
      </ol>
    </section>

    <section class="block-section">
      <div class="intro">
        <span class="section-label">{{ t('conversionPage.whyKicker') }}</span>
        <h2 class="section-title">{{ t('conversionPage.whyTitle') }}</h2>
      </div>
      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <article v-for="reason in whyReasons" :key="reason.titleKey" class="panel border-white/10">
          <span aria-hidden="true" class="mb-4 grid h-10 w-10 place-items-center rounded-xl border border-brand-accent/25 bg-brand-accent/10 font-bold text-brand-accent">✓</span>
          <h3 class="font-bold">{{ t(reason.titleKey) }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-neutral-400">{{ t(reason.descKey) }}</p>
        </article>
      </div>
    </section>

    <section class="w-full max-w-4xl py-14">
      <div class="intro">
        <span class="section-label">{{ t('conversionPage.faqKicker') }}</span>
        <h2 class="section-title">{{ t('conversionPage.faqTitle') }}</h2>
      </div>
      <details name="conversion-faq" v-for="item in faqItems" :key="item.qKey" class="group mb-3 rounded-2xl border border-white/10 bg-brand-surface p-5 open:border-brand-accent/40">
        <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
          {{ t(item.qKey) }} <span aria-hidden="true" class="text-xl text-brand-accent group-open:rotate-45">+</span>
        </summary>
        <p class="mt-3 text-sm leading-relaxed text-neutral-400">{{ t(item.aKey) }}</p>
      </details>
    </section>
    <HomeContact :title="t('conversionPage.ctaTitle')" />
  </div>
</template>

<style scoped>
.block-section {
  @apply w-full max-w-6xl py-14;
}
.intro {
  @apply mx-auto mb-10 max-w-2xl text-center;
}
.panel {
  @apply rounded-2xl border bg-brand-surface p-5 sm:p-6;
}
.checklist {
  @apply space-y-2 text-sm text-neutral-300;
}
.checklist li {
  @apply flex items-baseline gap-2;
}
.checklist li::before {
  content: '✓';
  @apply text-brand-accent;
}
</style>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { batteryCatalog } from '~/utils/batteryCatalog'
import { conversionKits, conversionTotal } from '~/utils/conversionKits'

const { t } = useI18n()
const calc = key => t('conversionCalculator.' + key)
const kitName = ref('Base')
const batteryKey = ref('none')
const selectedKit = computed(() => conversionKits.find(kit => kit.name === kitName.value))
watch(() => selectedKit.value.voltage, () => { batteryKey.value = 'none' })
const batteryOptions = computed(() => [
  { key: 'none', label: calc('none'), price: '0 zł' },
  ...(selectedKit.value.voltage === 48
    ? batteryCatalog.map(pack => ({ key: pack.key, label: pack.capacity.replace('Ah', ' Ah'), price: '+' + pack.buyPrice + ' zł', pack }))
    : [{ key: 'custom', label: calc('add'), price: calc('onRequest') }]),
])
const selectedBattery = computed(() => batteryOptions.value.find(b => b.key === batteryKey.value) ?? batteryOptions.value[0])
const total = computed(() => selectedBattery.value.key === 'custom' ? null : conversionTotal(selectedKit.value, selectedBattery.value.pack))
const telegramQuote = computed(() => {
  const kit = selectedKit.value
  const message = [calc('message'), kit.name, kit.voltage + ' V', kit.power, selectedBattery.value.label,
    total.value === null ? calc('quote') : total.value + ' zł'].join(' · ')
  return 'https://t.me/evola_manager?text=' + encodeURIComponent(message)
})

definePageMeta({ layout: 'showroom' })
const i18nHead = useLocaleHead({ addSeoAttributes: true })

useHead({
  htmlAttrs: computed(() => i18nHead.value.htmlAttrs),
  link: computed(() => i18nHead.value.link),
  meta: computed(() => i18nHead.value.meta),
})

const localePath = useLocalePath()

const seoMeta = computed(() => ({
  title: t('conversionPage.metaTitle'),
  description: t('conversionPage.metaDescription'),
}))

useSeoMeta({
  title: () => seoMeta.value.title,
  description: () => seoMeta.value.description,
  ogTitle: () => seoMeta.value.title,
  ogDescription: () => seoMeta.value.description,
  ogUrl: () => 'https://evola-bikes.com' + localePath('/conversion'),
  twitterImage: 'https://evola-bikes.com/assets/studio-bike1.webp',
  ogImage: 'https://evola-bikes.com/assets/studio-bike1.webp',

  twitterCard: 'summary_large_image',
})

const services = [
  {
    titleKey: 'conversionPage.conversionService.title',
    priceKey: 'conversionPage.conversionService.price',
    badgeKey: 'conversionPage.conversionService.badge',
    descKey: 'conversionPage.conversionService.description',
    featureKeys: ['conversionPage.conversionService.f1', 'conversionPage.conversionService.f2', 'conversionPage.conversionService.f3', 'conversionPage.conversionService.f4'],
    accent: true,
  },
  {
    titleKey: 'conversionPage.customBuild.title',
    priceKey: 'conversionPage.customBuild.price',
    badgeKey: '',
    descKey: 'conversionPage.customBuild.description',
    featureKeys: ['conversionPage.customBuild.f1', 'conversionPage.customBuild.f2', 'conversionPage.customBuild.f3', 'conversionPage.customBuild.f4'],
    accent: false,
  },
  {
    titleKey: 'conversionPage.batteryRepair.title',
    priceKey: 'conversionPage.batteryRepair.price',
    badgeKey: '',
    descKey: 'conversionPage.batteryRepair.description',
    featureKeys: ['conversionPage.batteryRepair.f1', 'conversionPage.batteryRepair.f2', 'conversionPage.batteryRepair.f3', 'conversionPage.batteryRepair.f4'],
    accent: false,
  },
  {
    titleKey: 'conversionPage.batteryBuild.title',
    priceKey: 'conversionPage.batteryBuild.price',
    badgeKey: '',
    descKey: 'conversionPage.batteryBuild.description',
    featureKeys: ['conversionPage.batteryBuild.f1', 'conversionPage.batteryBuild.f2', 'conversionPage.batteryBuild.f3', 'conversionPage.batteryBuild.f4'],
    accent: false,
  },
]

const motors = [
  {
    nameKey: 'conversionPage.midDriveName',
    descKey: 'conversionPage.midDriveDesc',
    proKeys: ['conversionPage.midDrivePro1', 'conversionPage.midDrivePro2', 'conversionPage.midDrivePro3'],
  },
  {
    nameKey: 'conversionPage.hubMotorName',
    descKey: 'conversionPage.hubMotorDesc',
    proKeys: ['conversionPage.hubMotorPro1', 'conversionPage.hubMotorPro2', 'conversionPage.hubMotorPro3'],
  },
]

const battSpecs = [
  'conversionPage.battSpec1',
  'conversionPage.battSpec2',
  'conversionPage.battSpec3',
  'conversionPage.battSpec4',
  'conversionPage.battSpec5',
  'conversionPage.battSpec6',
]

const suitableItems = [
  'conversionPage.suitableItem1',
  'conversionPage.suitableItem2',
  'conversionPage.suitableItem3',
  'conversionPage.suitableItem4',
]

const processSteps = [
  { titleKey: 'conversionPage.step1Title', descKey: 'conversionPage.step1Desc' },
  { titleKey: 'conversionPage.step2Title', descKey: 'conversionPage.step2Desc' },
  { titleKey: 'conversionPage.step3Title', descKey: 'conversionPage.step3Desc' },
  { titleKey: 'conversionPage.step4Title', descKey: 'conversionPage.step4Desc' },
]

const whyReasons = [
  { titleKey: 'conversionPage.why1Title', descKey: 'conversionPage.why1Desc' },
  { titleKey: 'conversionPage.why2Title', descKey: 'conversionPage.why2Desc' },
  { titleKey: 'conversionPage.why3Title', descKey: 'conversionPage.why3Desc' },
  { titleKey: 'conversionPage.why4Title', descKey: 'conversionPage.why4Desc' },
]

const faqItems = [
  { qKey: 'conversionPage.q1', aKey: 'conversionPage.a1' },
  { qKey: 'conversionPage.q2', aKey: 'conversionPage.a2' },
  { qKey: 'conversionPage.q3', aKey: 'conversionPage.a3' },
  { qKey: 'conversionPage.q4', aKey: 'conversionPage.a4' },
  { qKey: 'conversionPage.q5', aKey: 'conversionPage.a5' },
]

useHead(() => ({
  script: [
    {
      '@type': 'Service', name: t('conversionPage.heroTitle'), description: seoMeta.value.description,
      url: 'https://evola-bikes.com' + localePath('/conversion'),
      provider: {
        '@type': 'LocalBusiness', name: 'Evola Bikes', telephone: '+48789711631',
        address: { '@type': 'PostalAddress', streetAddress: 'Tarnogajska 37', addressLocality: 'Wrocław', addressCountry: 'PL' },
      },
      offers: [
        ...conversionKits.map(kit => ({
          '@type': 'Offer', priceCurrency: 'PLN', price: kit.price,
          name: [kit.name, kit.voltage + ' V', kit.power, calc('included'), calc('none')].join(' · '),
          url: 'https://evola-bikes.com' + localePath('/conversion') + '#conversion-calculator',
        })),
        ...services.slice(1).map(service => ({
          '@type': 'Offer', name: t(service.titleKey), description: t(service.descKey),
          ...(service.priceKey.includes('batteryBuild')
            ? { priceSpecification: { '@type': 'PriceSpecification', minPrice: 1200, priceCurrency: 'PLN' } }
            : {}),
        })),
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqItems.map(item => ({
        '@type': 'Question', name: t(item.qKey),
        acceptedAnswer: { '@type': 'Answer', text: t(item.aKey) },
      })),
    },
  ].map(data => ({
    type: 'application/ld+json', innerHTML: JSON.stringify({ '@context': 'https://schema.org', ...data }),
  })),
}))
</script>
