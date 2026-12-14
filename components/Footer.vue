<template>
  <footer class="border-t border-white/10 bg-[#100e0f] px-6">
    <div class="mx-auto grid max-w-7xl gap-6 py-10 md:grid-cols-[1.2fr_1.4fr_1fr]">
      <div>
        <NuxtLink :to="homePath" class="flex items-center gap-2 text-lg font-extrabold uppercase italic tracking-wider">
          <img src="/evola.svg" alt="" width="36" height="36" />
          <span>EVOLA <span class="text-brand-accent">BIKES</span></span>
        </NuxtLink>
        <a :href="mapUrl" class="mt-4 block text-sm hover:underline">{{ copy.address }}</a>
        <p class="mt-1 text-sm text-neutral-400">{{ copy.hours }}</p>
      </div>

      <nav aria-label="Footer navigation" class="flex flex-col items-start gap-3 text-sm text-neutral-300 md:justify-self-center">
        <NuxtLink v-for="link in footerLinks" :key="link.path" :to="link.path" class="transition-colors hover:text-brand-accent">{{ link.label }}</NuxtLink>
      </nav>

      <div class="flex flex-col items-start gap-3 font-semibold md:items-end">
        <a href="tel:+48789711631" class="text-sm text-white">+48 789 711 631</a>
        <a href="https://t.me/evola_manager" target="_blank" rel="noopener noreferrer" class="text-sm text-brand-accent">{{ copy.telegram }}</a>
        <small class="text-xs font-normal text-neutral-400">{{ copy.copyright }}</small>
        <a href="https://evolatec.pl" target="_blank" rel="noopener noreferrer" class="group inline-flex w-fit shrink-0 items-center gap-3 text-left">
          <img src="https://evolatec.pl/.netlify/images?w=96&amp;h=96&amp;q=80&amp;url=%2Flogo.webp" alt="Evolatec logo" width="36" height="36" loading="lazy" class="h-9 w-9 shrink-0 object-contain transition-transform group-hover:scale-110" />
          <span class="whitespace-nowrap"><span class="block text-[10px] font-medium uppercase text-neutral-400 transition-colors group-hover:text-white">Powered by</span><span class="block text-base font-bold text-brand-accent transition-colors group-hover:text-white">Evolatec</span></span>
        </a>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { mainPath } from '@/utils/mainPath'

const props = defineProps({
  language: { type: String, default: '' },
  standalone: { type: Boolean, default: false },
})

const { locale } = useI18n()
const localePath = useLocalePath()
const language = computed(() => props.language || locale.value)
const copyByLanguage = {
  pl: {
    address: 'ul. Tarnogajska 37, Wrocław',
    hours: 'Pon.–sob. 9:00–20:00',
    rental: 'Wynajem rowerów',
    batteries: 'Wynajem i sprzedaż baterii',
    conversion: 'Konwersja roweru',
    batteryRepair: 'Serwis baterii',
    bikeRepair: 'Serwis rowerów elektrycznych',
    telegram: 'Napisz na Telegramie',
    copyright: `© ${new Date().getFullYear()} Evola Bikes`,
  },
  en: {
    address: 'ul. Tarnogajska 37, Wrocław',
    hours: 'Mon–Sat 9:00–20:00',
    rental: 'E-bike rental',
    batteries: 'Battery rental and sales',
    conversion: 'Bike conversion',
    batteryRepair: 'Battery repair',
    bikeRepair: 'E-bike repair',
    telegram: 'Message on Telegram',
    copyright: `© ${new Date().getFullYear()} Evola Bikes`,
  },
  ru: {
    address: 'ul. Tarnogajska 37, Wrocław',
    hours: 'Пн–Сб 9:00–20:00',
    rental: 'Аренда велосипедов',
    batteries: 'Аренда и продажа батарей',
    conversion: 'Конверсия велосипеда',
    batteryRepair: 'Ремонт батарей',
    bikeRepair: 'Ремонт электровелосипедов',
    telegram: 'Написать в Telegram',
    copyright: `© ${new Date().getFullYear()} Evola Bikes`,
  },
}
const copy = computed(() => copyByLanguage[language.value] || copyByLanguage.pl)
const homePath = computed(() => props.standalone ? mainPath(language.value) : localePath('/', language.value))
const mapUrl = computed(() => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(copy.value.address + ', Polska')}`)
const footerLinks = computed(() => [
  { path: '/', label: copy.value.rental },
  { path: '/batteries', label: copy.value.batteries },
  { path: '/conversion', label: copy.value.conversion },
  { path: '/serwis-baterii', label: copy.value.batteryRepair },
  { path: '/serwis-rowerow-elektrycznych', label: copy.value.bikeRepair },
].map((link) => ({ ...link, path: localePath(link.path, language.value) })))
</script>