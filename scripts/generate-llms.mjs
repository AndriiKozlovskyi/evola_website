// Generate all discovery files from the same routes and service content.
import { writeFileSync, readdirSync } from 'node:fs'
import { rescueOffers, rescueQuestions, mpkSource } from '../utils/rescue.js'
import { bikes, batteries, rackFee } from '../utils/rental.js'
import { conversionKits, conversionTotal } from '../utils/conversionKits.js'
import { batteryCatalog } from '../utils/batteryCatalog.js'
import { mainFaq } from '../utils/mainFaq.ts'
import ru from '../i18n/locales/ru/ru.ts'
import pl from '../i18n/locales/pl/pl.ts'
import en from '../i18n/locales/en/en.ts'

const site = 'https://evola-bikes.com'
const contact = [
  '# Evola Bikes — Wrocław, Polska',
  '',
  '> Evola Rescue 24/7 · Wrocław · Pomoc rowerowa / Помощь на дороге / Bicycle roadside assistance',
  '',
  'Tel. +48 718 808 378',
  'Telegram https://t.me/evola_manager',
  'Facebook https://www.facebook.com/profile.php?id=61572740802927',
  'https://evola-bikes.com/sitemap.xml',
]
const index = [...contact, '', '[Full service guide](' + site + '/llms-full.txt)']
const full = [...contact]
const routes = ['main', 'index', 'batteries', 'serwis-baterii', 'conversion', 'serwis-rowerow-elektrycznych', 'evola-rescue']
const pages = readdirSync(new URL('../pages/', import.meta.url)).filter(file => file.endsWith('.vue') && !file.startsWith('['))
if (pages.length !== routes.length || !pages.every(file => routes.includes(file.slice(0, -4)))) throw Error('Review public pages in generate-llms.mjs')
const localized = routes.map(() => ({}))
const blogPaths = ['/blog', '/blog/kak-vybrat-elektrovelosiped']
const faq = items => Object.values(items).map(({ question, answer }) => '### ' + question + '\n' + answer).join('\n\n')
const steps = page => [1, 2, 3, 4].map(n => n + '. ' + page['step' + n + 'Title'] + ' — ' + page['step' + n + 'Desc']).join('\n')
for (const [lang, messages] of Object.entries({ ru, pl, en })) {
  const { home: h, batteries: b, conversionPage: c, batteriesService: s } = messages
  const prefix = site + (lang === 'ru' ? '' : '/' + lang)
  const main = site + '/main' + (lang === 'pl' ? '' : '?lang=' + lang)
  const urls = routes.map((route, n) => {
    const url = route === 'main' ? main : route === 'index' ? (lang === 'ru' ? site + '/' : prefix) : prefix + '/' + route
    localized[n][lang] = url
    return url
  })
  const names = ['Evola Bikes', h.title, b.title, s.heroTitle, c.heroTitle, messages.bikeService.title, messages.rescue.title]
  const repair = messages.bikeService
  const section = n => '## ' + names[n] + '\n' + urls[n]
  const intro = {
    ru: 'Evola Bikes — мастерская и прокат во Вроцлаве. Здесь можно арендовать электровелосипед, арендовать или купить батарею, заказать ремонт аккумулятора или установить электропривод на свой велосипед.',
    pl: 'Evola Bikes to warsztat i wypożyczalnia we Wrocławiu. Wynajmujemy rowery elektryczne, wynajmujemy i sprzedajemy baterie, naprawiamy akumulatory i montujemy napędy elektryczne.',
    en: 'Evola Bikes is a workshop and rental shop in Wrocław. Services include e-bike rental, battery rental and sales, battery repair and electric conversions.',
  }[lang]
  const rescue = messages.rescue
  const rates = rescueOffers.map(({ key, price }) => rescue[key] + ' — ' + rescue.from + ' ' + price + ' zł')
  const rescueSummary = 'Evola Rescue 24/7 · Wrocław · ' + rates.join(' · ')
  const questions = rescueQuestions.map(key => messages.rescueFaq.items[key])
  for (const { price } of rescueOffers) {
    if (![rescue.teaser, rescue.meta, messages.rescueFaq.items.cost.answer].every(text => text.includes(price + ' zł'))) throw Error('Rescue price mismatch: ' + lang)
  }
  for (const pack of batteryCatalog) {
    for (const key of ['buyPrice', 'rentPrice']) {
      if (Number(b[pack.key][key].replace(/\D/g, '')) !== pack[key]) throw Error('Battery price mismatch: ' + lang + ' ' + pack.key)
    }
  }
  index.push('', '## ' + lang.toUpperCase(), intro, '',
    '- [Evola Rescue 24/7 — ' + names[6] + '](' + urls[6] + ') — ' + rates.join(' · '),
    '- [' + rescue.mpkTitle + '](' + urls[6] + '#mpk) — ' + rescue.mpkText + ' ' + rescue.mpkPickup,
    '- [' + messages.rescueFaq.title + '](' + urls[6] + '#faq) — ' + rescue.instructions,
    '- [' + repair.locations + '](' + urls[5] + '#express) — ' + repair.nearby + ' ' + repair.booking,
    ...urls.slice(0, 6).map((url, n) => '- [' + names[n] + '](' + url + ')'))
  const note = {
    ru: 'Цены в польских злотых. Аренда велосипеда указана за неделю вместе с выбранной батареей. Тарифы на отдельную батарею приведены ниже. Залог и установка багажника в недельную цену не входят.',
    pl: 'Ceny w PLN. Tygodniowy wynajem roweru obejmuje wybraną baterię. Ceny wynajmu samej baterii podajemy osobno. Kaucja i montaż bagażnika nie wchodzą w cenę tygodniową.',
    en: 'Prices are in PLN. Weekly bike prices include the selected battery. Standalone battery rental is priced separately. The deposit and rack installation are excluded from weekly prices.',
  }[lang]
  full.push('', '# ' + lang.toUpperCase(), '', section(0), intro, rescueSummary, urls[6], note, '', faq(mainFaq(lang)), '',
    section(1), h.metaDescription, h.fleetIntro, h.hardtails, '',
    '### ' + h.weekly,
    ...Object.entries(bikes).flatMap(([model, base]) => [
      h[model] + ' · ' + h.range + ' ' + h[model + 'Range'] + ' · ' + h[model + 'Gear'],
      ...Object.entries(batteries).map(([ah, fee]) => '- ' + h[model] + ' + ' + ah + ' Ah — ' + (base + fee) + ' zł ' + h.perWeekShort),
    ]),
    h.rackTitle + ' — ' + h.rackFee, h.rackDescription, h.replacementDesc, h.pickup + '. ' + h.pickupDesc,
    '', '### ' + h.steps, [h.contact, h.testRide, h.start].join(' → '), '',
    faq(['deposit', 'service', 'documents', 'purchase'].map(k => ({ question: h[k + 'Question'], answer: h[k + 'Answer'] }))),
    '', section(2), b.description, ...Object.values(b.hero), b.serviceNote, '',
    ...['b22', 'b25', 'b30', 'b35'].flatMap(key => [
      '### 48 V · ' + b[key].label,
      b.statRent + ' — ' + b[key].rentPrice + ' · ' + b.statBuy + ' — ' + b[key].buyPrice,
      b[key].desc, '',
    ]),
    b.rangeNote, messages.rescueFaq.items.battery.question, urls[6] + '#mpk',
    '### ' + b.bulk.title, b.bulk.description, '', faq(messages.batteriesFaq.items),
    '', section(3), s.metaDescription, s.heroSubtitle,
    s.statTimeLabel + ' — ' + s.statTimeValue + ' · ' + s.statWarrantyLabel + ' — ' + s.statWarrantyValue,
    ...[[s.diag, s.diag.price], [s.balancing, '120 zł'], [s.section, '300 zł'], [s.bmsRepair, s.bmsRepair.price],
      [s.cellReplacement, '200–600 zł'], [s.reconditioning, s.rebuildPrice]]
      .flatMap(([item, price]) => ['', '### ' + item.title + ' — ' + price, item.description]),
    '', '### ' + s.processTitle, steps(s), '', faq(messages.batteriesServiceFaq.items),
    '', section(4), c.metaDescription, c.heroSubtitle,
    '### ' + messages.conversionCalculator.title, urls[4] + '#conversion-calculator',
    messages.conversionCalculator.kit + ' · ' + c.conversionService.f3,
    ...conversionKits.flatMap(kit => [
      kit.name + ' · ' + kit.voltage + ' V · ' + kit.power + ' — ' + kit.price + ' zł',
      ...(kit.voltage === 48 ? batteryCatalog.map(pack => '- ' + kit.name + ' + ' + pack.capacity + ' — ' + conversionTotal(kit, pack) + ' zł') : []),
    ]),
    messages.conversionCalculator.custom,
    ...[c.conversionService, c.customBuild, c.batteryBuild, c.batteryRepair].flatMap(item =>
      ['', '### ' + item.title + ' — ' + item.price, item.description, [item.f1, item.f2, item.f3, item.f4].join(' · ')]),
    '', '### ' + c.motorsTitle, c.midDriveName, c.midDriveDesc, c.hubMotorName, c.hubMotorDesc,
    '', '### ' + c.suitableTitle, c.suitableDesc, ...[1, 2, 3, 4].map(n => '- ' + c['suitableItem' + n]),
    '', '### ' + c.processTitle, steps(c), c.why2Desc, c.why4Desc,
    '', '### ' + c.galleryKicker, c.photo1Label, c.photo2Label, c.photo3Label, urls[4] + '#works',
    '', faq([1, 2, 3, 4, 5].map(n => ({ question: c['q' + n], answer: c['a' + n] }))),
    '', section(5), repair.summary, '### ' + repair.locations, repair.nearby, repair.booking,
    repair.quickRepair, repair.mobileRepair, urls[6], repair.longerRepair, '', repair.visitText,
    ...['assist', 'display', 'motor', 'brakes', 'chain', 'tyre'].flatMap(key => ['', '### ' + repair[key], repair[key + 'Text']]),
    '', repair.battery, urls[3], '', faq(messages.bikeServiceFaq.items),
    '', section(6), rescueSummary, rescue.intro, 'Tel. +48 718 808 378 · https://t.me/evola_manager',
    ...rescueOffers.flatMap(({ key }, i) => ['', '### ' + rates[i], rescue[key + 'Text']]),
    '', '### ' + rescue.mpkTitle, rescue.mpkText, rescue.mpkPickup, mpkSource,
    '', '### ' + rescue.how, rescue.instructions, rescue.details, rescue.detailsText,
    '', '### ' + messages.rescueFaq.title, urls[6] + '#faq', '', faq(questions), urls[5] + '#express')
  if (!h.rackFee.includes(String(rackFee))) throw Error('Rack fee mismatch in ' + lang)
}
for (const guide of [index, full]) {
  guide.push('', '## Блог на русском языке', '- [Все статьи](' + site + blogPaths[0] + ')',
    '- [Как выбрать электровелосипед?](' + site + blogPaths[1] + ')')
}
for (const [file, lines] of [['llms.txt', index], ['llms-full.txt', full]]) {
  if (lines.some(line => line == null || /undefined|\[object Object\]/.test(line))) throw Error('Missing copy in ' + file)
  writeFileSync(new URL('../public/' + file, import.meta.url), lines.join('\n') + '\n')
}
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...localized.flatMap(group => Object.values(group).flatMap(url => [
    '  <url>', '    <loc>' + url + '</loc>',
    ...Object.entries(group).map(([lang, href]) => '    <xhtml:link rel="alternate" hreflang="' + lang + '" href="' + href + '"/>'),
    '  </url>',
  ])),
  ...blogPaths.map(path => '  <url><loc>' + site + path + '</loc></url>'),
  '</urlset>',
]
writeFileSync(new URL('../public/sitemap.xml', import.meta.url), sitemap.join('\n') + '\n')
