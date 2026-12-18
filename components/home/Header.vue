<template>
  <header class="w-full border-b border-white/5 bg-[#121011]/80 backdrop-blur-md sticky top-0 z-40" data-purpose="top-navigation">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-[1fr_auto] items-center py-3 gap-y-2 lg:grid-cols-[1fr_auto_1fr] lg:h-20">
      <!-- Brand Logo -->
      <a class="flex w-fit items-center gap-2 sm:gap-3 group" data-purpose="brand-logo" :href="mainPath(locale)">
        <img src="/evola.svg" alt="" class="w-9 h-9 rounded-full group-hover:scale-105 transition-transform" />
        <span class="text-sm min-[390px]:text-lg font-extrabold tracking-wider uppercase italic text-white">
          EVOLA <span class="text-brand-accent">BIKES</span>
        </span>
      </a>
      <nav aria-label="Evola Bikes" data-purpose="pill-navigation"
        class="order-last col-span-2 mx-auto w-full max-w-lg rounded-2xl border border-white/10 bg-brand-surface p-1 lg:order-none lg:col-span-1 lg:w-[31rem]">
        <div class="relative grid grid-cols-4">
          <span v-if="activeIndex >= 0" aria-hidden="true"
            class="pointer-events-none absolute inset-y-0 left-0 w-1/4 rounded-xl bg-brand-accent shadow-sm motion-safe:transition-transform motion-safe:duration-300"
            :style="{ transform: 'translateX(' + activeIndex * 100 + '%)' }" />
          <NuxtLink v-for="(item, index) in links" :key="item.path" :to="localePath(item.path, locale)"
            class="relative flex min-h-10 items-center justify-center gap-1.5 rounded-xl text-[11px] min-[360px]:text-xs font-semibold transition-colors focus-visible:outline-white sm:gap-2 sm:text-sm"
            :class="activeIndex === index ? 'text-white' : 'text-neutral-300 hover:bg-white/5 hover:text-white'">
            <svg class="hidden h-4 w-4 shrink-0 min-[490px]:block" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path :d="item.icon" />
            </svg>
            {{ tabLabels?.[index] ?? t(item.label) }}
          </NuxtLink>
          <div ref="servicePicker" class="relative" @keydown.esc="closeServices" @focusout="leaveServices">
            <button ref="serviceButton" type="button" aria-controls="service-links" :aria-expanded="servicesOpen"
              class="flex min-h-10 w-full items-center justify-center gap-1 rounded-xl text-[11px] font-semibold hover:bg-white/5 focus-visible:outline-white min-[360px]:text-xs sm:text-sm"
              :class="activeIndex === 3 ? 'text-white' : 'text-neutral-300'" @click="servicesOpen = !servicesOpen">
              {{ tabLabels?.[3] ?? t('batteriesService.tab') }}
              <svg class="h-3 w-3 transition-transform" :class="{ 'rotate-180': servicesOpen }" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5"/></svg>
            </button>
            <div v-show="servicesOpen" id="service-links" class="absolute right-0 top-full z-50 mt-2 w-64 rounded-2xl border border-white/10 bg-brand-surface p-1.5 shadow-xl">
              <NuxtLink v-for="(item, i) in serviceLinks" :key="item.path" :to="localePath(item.path, locale)"
                class="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold hover:bg-white/5"
                active-class="bg-brand-accent/10 text-brand-accent" @click="servicesOpen = false">
                <svg class="h-5 w-5 shrink-0 text-brand-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path :d="item.icon"/></svg>
                {{ serviceLabels?.[i] ?? t(item.label) }}
              </NuxtLink>
            </div>
          </div>
        </div>
      </nav>
      <div class="flex items-center justify-self-end gap-1 xl:gap-3" data-purpose="header-actions">
        <NuxtLink :to="localePath('/evola-rescue', locale)" translate="no"
          class="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-brand-accent/70 bg-brand-accent/10 px-2 text-sm font-bold text-white hover:bg-brand-accent focus-visible:outline-brand-accent sm:px-3"
          active-class="!bg-brand-accent">
          <svg aria-hidden="true" class="hidden h-5 w-5 min-[360px]:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">
            <path d="M2 17V5h12v12H8m6-9h4l4 5v4h-2m-6 0h2M4 17H2m12-4h8"/>
            <circle cx="6" cy="17" r="2"/><circle cx="18" cy="17" r="2"/>
          </svg>
          Rescue
        </NuxtLink>
        <div ref="languagePicker" translate="no" class="relative notranslate" @keydown.esc="closeLanguages" @focusout="onFocusOut">
          <button
            ref="languageButton" type="button" :aria-expanded="languagesOpen"
            :aria-label="languageLabels[locale] + ' · ' + locale.toUpperCase()"
            class="inline-flex min-h-11 items-center gap-2 rounded-xl px-2 text-sm font-semibold text-white hover:bg-white/5 focus-visible:outline-brand-accent"
            @click="languagesOpen = !languagesOpen"
          >
            <svg aria-hidden="true" class="hidden h-5 w-5 min-[390px]:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
              <circle cx="12" cy="12" r="10" />
              <ellipse cx="12" cy="12" rx="4.3" ry="10" />
              <path d="M2 12h20" />
            </svg>
            <span aria-hidden="true" class="uppercase">{{ locale }}</span>
          </button>
          <div v-if="languagesOpen" class="absolute right-0 top-full z-50 mt-2 w-40 rounded-xl border border-white/10 bg-brand-surface p-1 shadow-xl shadow-black/50">
            <NuxtLink
              v-for="(name, code) in languages" :key="code" :to="mainLocale ? mainPath(code) : switchLocalePath(code)"
              :lang="code" :hreflang="code"
              class="flex min-h-11 items-center justify-between rounded-lg px-3 text-sm font-medium focus-visible:outline-brand-accent"
              :class="locale === code ? 'bg-brand-accent/15 text-white' : 'text-neutral-200 hover:bg-white/10'"
              @click="languagesOpen = false"
            >
              {{ name }}
              <span v-if="locale === code" class="text-brand-accent" aria-hidden="true">✓</span>
            </NuxtLink>
          </div>
        </div>
        <a class="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-accent hover:bg-brand-accentHover text-white text-sm font-semibold shadow-lg shadow-brand-accent/20 transition-all" href="tel:+48718808378">
          <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" stroke-linecap="round" stroke-linejoin="round"></path>
          </svg>
          <span translate="no" class="notranslate whitespace-nowrap lg:sr-only xl:not-sr-only">+48 718 808 378</span>
        </a>
      </div>
    </div>
  </header>
</template>

<script setup>
const props = defineProps({ mainLocale: String, tabLabels: Array, serviceLabels: Array })
const { t, locale: siteLocale } = useI18n()
const locale = computed(() => props.mainLocale || siteLocale.value)
const route = useRoute()
const links = [
  { path: '/', label: 'home.rental', icon: 'M9 16a4 4 0 1 1-8 0 4 4 0 1 1 8 0Zm14 0a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM5 16l4-8 4 8H5m8 0 3-9m3 9-4-12h-3M7 8h9M6 5h4' },
  { path: '/batteries', label: 'home.batteries', icon: 'M4 6h13a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm18 4v4M6 10v4m4-4v4m4-4v4' },
  { path: '/conversion', label: 'home.conversion', icon: 'M13 2 4 14h7l-1 8 10-13h-7z' },
]
const serviceLinks = [
  { path: '/serwis-rowerow-elektrycznych', label: 'bikeService.link', icon: links[0].icon },
  { path: '/serwis-baterii', label: 'batteriesService.link', icon: links[1].icon },
]
const servicesOpen = ref(false)
const servicePicker = ref(null)
const serviceButton = ref(null)
function closeServices() {
  servicesOpen.value = false
  serviceButton.value?.focus()
}
function leaveServices(event) {
  if (event.relatedTarget && !servicePicker.value?.contains(event.relatedTarget)) servicesOpen.value = false
}
const localePath = useLocalePath()
const languageLabels = { ru: 'Выбрать язык', pl: 'Wybierz język', en: 'Choose language' }
const activeIndex = computed(() => {
  if (props.mainLocale) return -1
  const matches = item => localePath(item.path).replace(/\/$/, '') === route.path.replace(/\/$/, '')
  return serviceLinks.some(matches) ? links.length : links.findIndex(matches)
})
const switchLocalePath = useSwitchLocalePath()

const languages = { ru: 'Русский', pl: 'Polski', en: 'English' }
const languagesOpen = ref(false)
const languagePicker = ref(null)
const languageButton = ref(null)

function closeLanguages() {
  languagesOpen.value = false
  languageButton.value?.focus()
}

function onFocusOut(event) {
  if (event.relatedTarget && !languagePicker.value?.contains(event.relatedTarget)) languagesOpen.value = false
}

function onOutsidePress(event) {
  if (!servicePicker.value?.contains(event.target)) servicesOpen.value = false
  if (!languagePicker.value?.contains(event.target)) languagesOpen.value = false
}

onMounted(() => document.addEventListener('pointerdown', onOutsidePress))
onBeforeUnmount(() => document.removeEventListener('pointerdown', onOutsidePress))
</script>
