// Run with Node 24 after editing prices, FAQs or translations.
import { writeFileSync } from 'node:fs'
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
  'Tarnogajska 37, Wrocław, Polska',
  'Poniedziałek–sobota / Monday–Saturday / Пн–Сб 09:00–20:00 (Europe/Warsaw)',
  'Tel. +48 789 711 631',
  'Telegram https://t.me/evola_manager',
  'Facebook https://www.facebook.com/profile.php?id=61572740802927',
  'Google Maps https://www.google.com/maps/dir/?api=1&destination=Tarnogajska+37+Wroclaw',
  'https://evola-bikes.com/sitemap.xml',
]
const index = [...contact, '', '[Full service guide](' + site + '/llms-full.txt)']
const full = [...contact]
const faq = items => Object.values(items).map(({ question, answer }) => '### ' + question + '\n' + answer).join('\n\n')
const steps = page => [1, 2, 3, 4].map(n => n + '. ' + page['step' + n + 'Title'] + ' — ' + page['step' + n + 'Desc']).join('\n')
for (const [lang, messages] of Object.entries({ ru, pl, en })) {
  const { home: h, batteries: b, conversionPage: c, batteriesService: s } = messages
  const prefix = site + (lang === 'ru' ? '' : '/' + lang)
  const main = site + '/main' + (lang === 'pl' ? '' : '?lang=' + lang)
  const urls = [main, prefix === site ? site + '/' : prefix, prefix + '/batteries', prefix + '/serwis-baterii', prefix + '/conversion', prefix + '/serwis-rowerow-elektrycznych']
  const names = ['Evola Bikes · Tarnogajska 37', h.title, b.title, s.heroTitle, c.heroTitle, messages.bikeService.title]
  const repair = messages.bikeService
  const section = n => '## ' + names[n] + '\n' + urls[n]
  const intro = {
    ru: 'Evola Bikes — мастерская и прокат во Вроцлаве. Здесь можно арендовать электровелосипед, арендовать или купить батарею, заказать ремонт аккумулятора или установить электропривод на свой велосипед.',
    pl: 'Evola Bikes to warsztat i wypożyczalnia we Wrocławiu. Wynajmujemy rowery elektryczne, wynajmujemy i sprzedajemy baterie, naprawiamy akumulatory i montujemy napędy elektryczne.',
    en: 'Evola Bikes is a workshop and rental shop in Wrocław. Services include e-bike rental, battery rental and sales, battery repair and electric conversions.',
  }[lang]
  index.push('', '## ' + lang.toUpperCase(), intro, ...urls.map((url, n) => '- [' + names[n] + '](' + url + ')'))
  const note = {
    ru: 'Цены в польских злотых. Аренда велосипеда указана за неделю вместе с выбранной батареей. Тарифы на отдельную батарею приведены ниже. Залог и установка багажника в недельную цену не входят.',
    pl: 'Ceny w PLN. Tygodniowy wynajem roweru obejmuje wybraną baterię. Ceny wynajmu samej baterii podajemy osobno. Kaucja i montaż bagażnika nie wchodzą w cenę tygodniową.',
    en: 'Prices are in PLN. Weekly bike prices include the selected battery. Standalone battery rental is priced separately. The deposit and rack installation are excluded from weekly prices.',
  }[lang]
  full.push('', '# ' + lang.toUpperCase(), '', section(0), intro, note, '', faq(mainFaq(lang)), '',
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
    b.rangeNote, '### ' + b.bulk.title, b.bulk.description, '', faq(messages.batteriesFaq.items),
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
    '', section(5), repair.summary, repair.visitText,
    ...['assist', 'display', 'motor', 'brakes', 'chain', 'tyre'].flatMap(key => ['', '### ' + repair[key], repair[key + 'Text']]),
    '', repair.battery, urls[3], '', faq(messages.bikeServiceFaq.items))
  if (!h.rackFee.includes(String(rackFee))) throw Error('Rack fee mismatch in ' + lang)
}
for (const guide of [index, full]) {
  guide.push('', '## Блог на русском языке', '[Все статьи](' + site + '/blog)',
    '[Как выбрать электровелосипед?](' + site + '/blog/kak-vybrat-elektrovelosiped)')
}
for (const [file, lines] of [['llms.txt', index], ['llms-full.txt', full]]) {
  if (lines.some(line => line == null || /undefined|\[object Object\]/.test(line))) throw Error('Missing copy in ' + file)
  writeFileSync(new URL('../public/' + file, import.meta.url), lines.join('\n') + '\n')
}
