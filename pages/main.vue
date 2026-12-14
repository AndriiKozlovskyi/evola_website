<script setup lang="ts">
definePageMeta({ layout: false, key: route => String(route.query.lang || "pl") })
defineI18nRoute(false)

const root = 'https://evola-bikes.com'
const languages = { pl: 'Polski', en: 'English', ru: 'Русский' }
const query = useRoute().query.lang
const lang = query === 'ru' || query === 'en' ? query : 'pl'
const url = root + mainPath(lang)
const prefix = lang === 'ru' ? '' : '/' + lang
const pick = <T,>(pl: T, en: T, ru: T): T => ({ pl, en, ru })[lang]
const contactTitle = pick('Skontaktuj się z nami', 'Get in touch', 'Свяжитесь с нами')
const contactLabel = pick('Kontakt', 'Contact', 'Контакты')
const title = pick(
  "Wynajem i serwis e-bike’ów we Wrocławiu | Evola Bikes",
  "E-bike rental and service in Wrocław | Evola Bikes",
  "Аренда и сервис электровелосипедов во Вроцлаве | Evola Bikes"
)
const description = pick(
  "Evola Bikes przy ul. Tarnogajskiej 37 we Wrocławiu wynajmuje rowery elektryczne i baterie, naprawia akumulatory i montuje napędy elektryczne.",
  "Evola Bikes at Tarnogajska 37 in Wrocław rents e-bikes and batteries, repairs battery packs and converts bikes to electric.",
  "Evola Bikes во Вроцлаве на Tarnogajska 37 сдаёт в аренду электровелосипеды и батареи, ремонтирует аккумуляторы и устанавливает электроприводы."
)
const h1 = pick(
  "Wynajem i serwis rowerów elektrycznych we Wrocławiu",
  "E-bike rental and service in Wrocław",
  "Аренда и сервис электровелосипедов во Вроцлаве"
)
const intro = pick(
  "Evola Bikes to warsztat i wypożyczalnia rowerów elektrycznych we Wrocławiu. Wynajmujemy rowery i baterie, budujemy i regenerujemy akumulatory oraz montujemy napędy elektryczne w tradycyjnych rowerach.",
  "Evola Bikes is an e-bike workshop and rental shop in Wrocław. We rent e-bikes and batteries, build and rebuild battery packs, and convert conventional bikes to electric.",
  "Evola Bikes — специализированная мастерская и прокат электровелосипедов во Вроцлаве. Сдаём велосипеды и батареи в аренду, собираем и восстанавливаем аккумуляторы, переоборудуем обычные велосипеды в электрические."
)
const bikeServicePath = prefix + '/serwis-rowerow-elektrycznych'
const serviceLabels = [pick("Serwis rowerów elektrycznych", "E-bike repair", "Ремонт электровелосипедов"), pick("Serwis baterii", "Battery repair", "Ремонт батарей")]
const bikeServiceSummary = pick("Diagnostyka elektryki, naprawa napędu i serwis mechaniczny. Wstępną wycenę przygotujemy na podstawie opisu usterki.", "Electrical diagnostics, drive repairs and mechanical servicing. Describe the issue for an individual estimate.", "Диагностика электрики, ремонт привода и обслуживание механики. Стоимость уточним по описанию проблемы.")
const tabLabels = [
  pick("Wynajem", "Rental", "Аренда"),
  pick("Baterie", "Batteries", "Батареи"),
  pick("Konwersja", "Conversion", "Конверсия"),
  pick("Serwis", "Service", "Сервис"),
]
const copyright = '\u00a9 ' + new Date().getFullYear() + ' Evola Bikes'
const brand = 'Evola Bikes'
const phone = '+48 789 711 631'
const tel = '+48789711631'
const street = 'Tarnogajska 37'
const city = 'Wrocław'
const address = 'ul. ' + street + ', ' + city
const hours = pick(
  'Pon.–sob. 9:00–20:00',
  "Mon–Sat 9:00–20:00",
  "Пн–Сб 9:00–20:00"
)
const map = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(address + ', Polska')
const labels = pick(
  { directions: 'Wyznacz trasę', call: 'Zadzwoń', home: 'Strona główna', telegram: 'Napisz na Telegramie' },
  {"directions":"Get directions","call":"Call us","home":"Home","telegram":"Message on Telegram"},
  {"directions":"Маршрут","call":"Позвонить","home":"Главная","telegram":"Написать в Telegram"}
)
const telegram = 'https://t.me/evola_manager'
const headings = pick(
  ["Czego potrzebujesz do jazdy?","Wynająć rower czy przerobić własny?","Co warto wiedzieć przed wizytą?"],
  ["What do you need for your ride?","Rent an e-bike or convert your own?","Before your visit"],
  ["Что вам нужно для поездок?","Арендовать велосипед или переоборудовать свой?","Что важно знать перед визитом?"]
)
const lead = pick(
  "Możesz wynająć e-bike, zlecić naprawę baterii lub zamówić montaż napędu w swoim rowerze.",
  "Rent an e-bike, have a battery repaired or get an electric drive fitted to your bike.",
  "У нас можно арендовать электровелосипед, отремонтировать батарею или установить электропривод на свой велосипед."
)
const comparison = pick(
  "Jeśli potrzebujesz roweru na kilka zmian kurierskich, możesz wynająć w Evola Bikes hardtail z baterią 20 Ah. Jeśli chcesz zachować własną ramę i osprzęt, wybierz konwersję.",
  "For a few courier shifts, rent a hardtail with a 20 Ah battery. A conversion lets you keep your own frame and components.",
  "Для нескольких курьерских смен можно арендовать хардтейл с батареей 20 А·ч. При конверсии вы сохраните привычную раму и оборудование."
)
const columns = pick(
  ['Usługa', 'Rower', 'Rozliczenie'],
  ["Service","Bike","Payment"],
  ["Услуга","Велосипед","Оплата"]
)
const rows: string[][] = pick(
  [["Wynajem","Rower Evola z baterią 20–35 Ah","Opłata tygodniowa"],["Konwersja","Twój rower z silnikiem centralnym lub w piaście","Jednorazowy koszt montażu"]],
  [["Rental","Evola bike with a 20–35 Ah battery","Weekly"],["Conversion","Your bike with a mid-drive or hub motor","One-time installation fee"]],
  [["Аренда","Велосипед Evola с батареей 20–35 А·ч","Понедельно"],["Конверсия","Ваш велосипед с кареточным мотором или мотор-колесом","Разовая оплата монтажа"]]
)
const faqs = mainFaq(lang)
type Service = { name: string; text: string; image: string; alt: string; price: number; path: string; weekly: boolean }
const services: Service[] = [
  {
    name: pick("Wynajem rowerów", "E-bike rental", "Аренда велосипедов"),
    text: pick("Hardtail z baterią 20 Ah kosztuje od 200 zł za tydzień.", "A hardtail with a 20 Ah battery starts at 200 zł per week.", "Аренда хардтейла с батареей 20 А·ч стоит от 200 zł в неделю."),
    "image": "/assets/kross-hero.webp",
    alt: pick("Czarny rower elektryczny KROSS z baterią w ramie", "Black KROSS e-bike with a frame battery", "Чёрный электровелосипед KROSS с батареей в раме"),
    "price": 200,
    path: prefix || '/',
    "weekly": true
  },
  {
    name: pick("Wynajem i sprzedaż baterii", "Battery rental and sales", "Аренда и продажа батарей"),
    text: pick("Wynajem baterii 48 V zaczyna się od 50 zł tygodniowo, a zakup od 1200 zł.", "A 48 V battery costs from 50 zł a week to rent or from 1,200 zł to buy.", "Аренда батареи 48 В стоит от 50 zł в неделю, покупка — от 1200 zł."),
    image: "/assets/battery_hero1.webp",
    alt: pick("Bateria rowerowa 48 V", "48 V e-bike battery", "Батарея 48 В"),
    "price": 50,
    path: prefix + "/batteries",
    "weekly": true
  },
  {
    name: pick("Konwersja roweru", "E-bike conversion", "Конверсия велосипеда"),
    text: pick("Montaż napędu elektrycznego w Twoim rowerze kosztuje od 1 200 zł.", "Fitting an electric drive to your bike starts at 1,200 zł.", "Установка электропривода на ваш велосипед от 1 200 zł."),
    "image": "/assets/studio-bike1.webp",
    alt: pick("Giant z napędem elektrycznym po konwersji", "Giant bike converted to electric drive", "Велосипед Giant после установки электропривода"),
    "price": 1200,
    path: prefix + "/conversion",
    "weekly": false
  },
  {
    name: pick("Serwis baterii", "Battery repair", "Ремонт батарей"),
    text: pick("Diagnostyka od 50 zł. Balansowanie ogniw kosztuje 120 zł.", "Diagnostics start at 50 zł. Cell balancing costs 120 zł.", "Диагностика от 50 zł. Балансировка стоит 120 zł."),
    image: "/assets/battery-inside.webp",
    alt: pick("Ogniwa baterii Evola", "Evola battery cells", "Ячейки батареи Evola"),
    price: 50,
    path: prefix + "/serwis-baterii",
    weekly: false
  }
]
const mapEmbed = 'https://www.google.com/maps?q=' + encodeURIComponent(address + ', Polska') + '&z=16&hl=' + lang + '&output=embed'
const contacts = [
  { label: pick('Telefon', 'Phone', 'Телефон'), value: phone, href: 'tel:' + tel,
    icon: 'M6 3H3v3a15 15 0 0 0 15 15h3v-5l-5-2-2 2a14 14 0 0 1-6-6l2-2-2-5Z' },
  { label: 'Telegram', value: '@evola_manager', href: telegram,
    icon: 'M2 11 22 3l-4 18-7-6 6-7-9 6Z' },
  { label: 'Facebook', value: brand, href: 'https://www.facebook.com/profile.php?id=61572740802927',
    icon: 'M14 22V13h3l1-4h-4V7q0-2 2-2h2V2h-4q-4 0-4 5v2H7v4h3v9Z' },
  { label: 'Google Maps', value: address, href: map,
    icon: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0' },
]
const opened = ref<number | null>(null)

useSeoMeta({
  title, description, ogTitle: title, ogDescription: description, ogType: 'website',
  ogUrl: url, ogLocale: pick('pl_PL', 'en_US', 'ru_RU'), ogImage: root + services[0].image,
  twitterCard: 'summary_large_image', twitterImage: root + services[0].image,
})
const businessId = root + '/#business'
const prices = services.map((s, i) => ({
  '@type': 'PriceSpecification', '@id': url + '#price-' + i,
  name: s.text, priceCurrency: 'PLN', minPrice: s.price,
}))
const schemas = [
  { '@type': 'LocalBusiness', '@id': businessId, name: brand, url: root, telephone: tel,
    image: root + services[0].image, openingHours: 'Mo-Sa 09:00-20:00',
    address: { '@type': 'PostalAddress', streetAddress: street, addressLocality: city, addressCountry: 'PL' },
    sameAs: [telegram, 'https://www.facebook.com/profile.php?id=61572740802927'] },
  { '@type': 'BreadcrumbList', itemListElement: [root + services[0].path, url].map((item, i) => ({
    '@type': 'ListItem', position: i + 1, name: i ? brand : labels.home, item,
  })) },
  { '@type': 'FAQPage', mainEntity: faqs.map(f => ({
    '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })) },
  { '@type': 'WebPage', url, name: title, inLanguage: lang,
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['#main-title', '#main-intro'] } },
  { '@graph': prices },
  { '@graph': services.map((s, i) => ({
    '@type': 'Service', name: s.name, description: s.text, url: root + s.path, areaServed: city,
    provider: { '@id': businessId },
    offers: { '@type': 'Offer', priceCurrency: 'PLN', url: root + s.path,
      priceSpecification: { '@id': prices[i]['@id'] },
      ...(s.weekly ? { eligibleDuration: { '@type': 'QuantitativeValue', value: 1, unitCode: 'WEE' } } : {}) },
  })) },
]
useHead({
  htmlAttrs: { lang },
  link: [{ rel: 'canonical', href: url }, ...Object.keys(languages).map(hreflang => ({ rel: 'alternate', hreflang, href: root + mainPath(hreflang) }))],
  script: schemas.map((schema, i) => ({
    key: 'main-' + i, type: 'application/ld+json', innerHTML: JSON.stringify({ '@context': 'https://schema.org', ...schema }),
  })),
})
</script>

<template>
  <div class="min-h-screen bg-[#121011] font-sans text-white antialiased selection:bg-brand-accent">
    <HomeHeader :main-locale="lang" :tab-labels="tabLabels" :service-labels="serviceLabels" />
    <main class="flex flex-col items-center px-6 pb-14 [&>section]:w-full [&>section]:max-w-6xl">
      <section class="grid items-center gap-7 py-8 lg:grid-cols-2 lg:py-16">
        <div>
          <h1 id="main-title" class="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-5xl">{{ h1 }}</h1>
          <p id="main-intro" class="mt-4 leading-relaxed text-neutral-300">{{ intro }}</p>
          <address class="mt-6 flex items-center gap-3 not-italic">
            <svg class="h-7 w-7 shrink-0 text-brand-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            <div><strong>{{ address }}</strong><div class="text-sm text-neutral-400">{{ hours }}</div></div>
          </address>
          <div class="mt-5 flex gap-3 text-center text-sm font-bold">
            <a :href="map" class="flex-1 rounded-xl bg-brand-accent px-3 py-4 hover:bg-brand-accentHover">{{ labels.directions }}</a>
            <a :href="'tel:' + tel" class="flex-1 rounded-xl border border-white/15 bg-white/5 px-3 py-4 hover:bg-white/10">{{ labels.call }}</a>
          </div>
        </div>
        <img :src="services[0].image" :alt="services[0].alt" width="1448" height="1086" fetchpriority="high"
          class="hidden w-full rounded-3xl lg:block" />
      </section>
      <section class="border-t border-white/10 py-8 sm:py-12">
        <h2 class="text-2xl font-bold sm:text-3xl">{{ headings[0] }}</h2>
        <p class="mt-3 max-w-2xl text-neutral-300">{{ lead }}</p>
        <div class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <NuxtLink v-for="s in services" :key="s.path" :to="s.path"
            class="group flex items-center overflow-hidden rounded-2xl border border-white/10 bg-brand-surface hover:border-brand-accent/70 md:flex-col md:items-stretch">
            <div v-if="s.path.endsWith('/batteries')" class="grid aspect-square w-[29%] shrink-0 place-items-center bg-[#121011] md:aspect-[4/3] md:w-full">
              <div class="relative aspect-[2/1] w-full">
                <img :src="s.image" :alt="s.alt" width="420" height="420" loading="lazy" class="h-full w-full object-cover" />
                <img src="/assets/evola-decal.webp" alt="" width="256" height="256" loading="lazy"
                  class="absolute left-[57%] top-[54%] w-[18%] -translate-x-1/2 -translate-y-1/2" />
              </div>
            </div>
            <img v-else :src="s.image" :alt="s.alt" width="360" height="270" loading="lazy"
              class="aspect-square w-[29%] shrink-0 object-cover md:aspect-[4/3] md:w-full" />
            <div class="min-w-0 flex-1 p-4">
              <h3 class="flex items-start justify-between gap-2 font-bold">{{ s.name }}<UiArrow class="mt-0.5 text-brand-accent" /></h3>
              <p class="mt-2 text-sm leading-relaxed text-neutral-300">{{ s.text }}</p>
            </div>
          </NuxtLink>
        </div>
        <NuxtLink :to="bikeServicePath" class="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-brand-surface px-5 py-4 hover:border-brand-accent">
          <div>
            <h3 class="font-bold">{{ serviceLabels[0] }}</h3>
            <p class="mt-1 text-sm text-neutral-300">{{ bikeServiceSummary }}</p>
          </div>
          <span aria-hidden="true" class="text-xl text-brand-accent"><UiArrow /></span>
        </NuxtLink>
      </section>
      <section class="py-6 sm:py-10">
        <h2 class="text-2xl font-bold sm:text-3xl">{{ headings[1] }}</h2>
        <p class="mt-3 max-w-3xl leading-relaxed text-neutral-300">{{ comparison }}</p>
        <div class="mt-6 overflow-hidden rounded-2xl border border-white/10">
          <table class="w-full table-fixed text-left text-xs sm:text-base">
            <thead class="bg-brand-surface">
              <tr><th v-for="label in columns" :key="label" scope="col" class="px-2 py-4 first:w-[28%] sm:px-5">{{ label }}</th></tr>
            </thead>
            <tbody>
              <tr v-for="row in rows" :key="row[0]" class="border-t border-white/10">
                <th scope="row" class="px-2 py-4 sm:px-5">{{ row[0] }}</th>
                <td v-for="value in row.slice(1)" :key="value" class="px-2 py-4 text-neutral-300 sm:px-5">{{ value }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section class="py-8">
        <h2 class="mb-6 text-2xl font-bold sm:text-3xl">{{ headings[2] }}</h2>
        <div v-for="(faq, i) in faqs" :key="faq.question" class="mb-3 rounded-2xl border border-white/10 bg-brand-surface">
          <h3>
            <button :id="'q-'+i" type="button" class="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold"
              :aria-expanded="opened === i" :aria-controls="'a-'+i" @click="opened = opened === i ? null : i">
              {{ faq.question }}
              <svg aria-hidden="true" class="h-5 w-5 shrink-0 text-brand-accent" viewBox="0 0 20 20" stroke="currentColor" stroke-width="2">
                <path d="M2 10h16"/><path v-if="opened !== i" d="M10 2v16"/>
              </svg>
            </button>
          </h3>
          <div v-show="opened === i" :id="'a-'+i" role="region" :aria-labelledby="'q-'+i" class="px-5 pb-5 text-sm leading-relaxed text-neutral-300">{{ faq.answer }}</div>
        </div>
      </section>
      <section aria-labelledby="contact-title" class="pt-6">
        <p class="mb-3 text-xs font-bold uppercase tracking-widest text-neutral-400">{{ contactLabel }}</p>
        <div class="grid gap-5 rounded-3xl bg-brand-surface p-3 lg:grid-cols-[2fr_3fr] lg:p-5">
          <div class="flex flex-col gap-3 p-1 lg:p-3">
            <h2 id="contact-title" class="mb-4 text-2xl font-bold lg:mb-12 lg:text-3xl">{{ contactTitle }}</h2>
            <a v-for="contact in contacts" :key="contact.href" :href="contact.href"
              class="group flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3 transition-colors hover:bg-white/10 focus-visible:outline-brand-accent">
              <svg aria-hidden="true" class="h-5 w-5 shrink-0 text-brand-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path :d="contact.icon"/></svg>
              <span><span class="block text-xs text-neutral-400">{{ contact.label }}</span><strong class="text-sm sm:text-base">{{ contact.value }}</strong></span>
              <span aria-hidden="true" class="ml-auto text-neutral-400 group-hover:text-brand-accent"><UiArrow /></span>
            </a>
          </div>
          <iframe :src="mapEmbed" :title="brand + ' — ' + address" loading="lazy" allowfullscreen
            referrerpolicy="no-referrer-when-downgrade"
            class="h-72 w-full rounded-2xl border-0 grayscale invert contrast-125 brightness-90 lg:h-full" />
        </div>
      </section>
    </main>
    <footer class="border-t border-white/10 bg-[#100e0f] px-6">
      <div class="mx-auto grid max-w-7xl gap-6 py-10 md:grid-cols-3">
        <div>
          <NuxtLink :to="mainPath(lang)" class="flex items-center gap-2 text-lg font-extrabold uppercase italic tracking-wider">
          <img src="/evola.svg" alt="" width="36" height="36" />
          <span>{{ brand.split(' ')[0] }} <span class="text-brand-accent">{{ brand.split(' ')[1] }}</span></span>
        </NuxtLink>
          <a :href="map" class="mt-4 block text-sm hover:underline">{{ address }}</a>
          <p class="mt-1 text-sm text-neutral-400">{{ hours }}</p>
        </div>
        <nav :aria-label="brand" class="flex flex-col items-start gap-3 md:justify-self-center">
          <NuxtLink v-for="service in services" :key="service.path" :to="service.path" class="hover:text-brand-accent">{{ service.name }}</NuxtLink>
          <NuxtLink :to="bikeServicePath" class="hover:text-brand-accent">{{ serviceLabels[0] }}</NuxtLink>
        </nav>
        <div class="flex flex-col gap-3 font-semibold md:items-end">
          <a :href="'tel:' + tel">{{ phone }}</a>
          <a :href="telegram" class="text-brand-accent">{{ labels.telegram }}</a>
          <small class="font-normal text-neutral-400">{{ copyright }}</small>
          <a href="https://evolatec.pl" target="_blank" rel="noopener noreferrer" class="inline-flex w-[168px] shrink-0 items-center gap-3 rounded-xl border border-brand-accent/30 bg-brand-accent/10 px-4 py-2.5 text-left text-white transition-colors hover:border-brand-accent/60 hover:bg-brand-accent/15">
            <img src="https://evolatec.pl/.netlify/images?w=96&amp;h=96&amp;q=80&amp;url=%2Flogo.webp" alt="Evolatec logo" width="36" height="36" loading="lazy" class="h-9 w-9 shrink-0 rounded-lg object-contain" />
            <span class="whitespace-nowrap"><span class="block text-[10px] font-medium uppercase text-neutral-400">Powered by</span><span class="block text-base font-bold text-brand-accent">Evolatec</span></span>
          </a>
        </div>
      </div>
    </footer>
  </div>
</template>
