import { bikes, batteries } from '~/utils/rental'

export function useHomeSeo() {
  const { t } = useI18n()
  const localePath = useLocalePath()
  const head = useLocaleHead({ addSeoAttributes: true })
  useHead(() => ({
    htmlAttrs: head.value.htmlAttrs,
    link: head.value.link,
    meta: head.value.meta,
  }))

  useHead(() => ({
    script: [{
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: 'Evola Bikes',
        url: 'https://evola-bikes.com',
        image: 'https://evola-bikes.com/assets/kross-hero.webp',
        telephone: '+48718808378',
        email: 'evolateam@gmail.com',
        areaServed: 'Wrocław',
        sameAs: ['https://t.me/evola_manager', 'https://www.facebook.com/profile.php?id=61572740802927'],
        makesOffer: Object.entries(bikes).flatMap(([model, base]) =>
          Object.entries(batteries).map(([ah, fee]) => ({
            '@type': 'Offer',
            name: t('home.' + model) + ' · ' + ah + ' Ah ' + t('home.perWeekShort'),
            price: base + fee,
            priceCurrency: 'PLN',
          }))
        ),
      }),
    }, {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'FAQPage',
        mainEntity: ['deposit', 'service', 'documents', 'purchase'].map(key => ({
          '@type': 'Question', name: t('home.' + key + 'Question'),
          acceptedAnswer: { '@type': 'Answer', text: t('home.' + key + 'Answer') },
        })),
      }),
    }],
  }))
  const title = computed(() => t('home.title') + ' | Evola Bikes')
  useSeoMeta({
    title: () => title.value,
    ogTitle: () => title.value,
    description: () => t('home.metaDescription'),
    ogDescription: () => t('home.metaDescription'),
    ogUrl: () => 'https://evola-bikes.com' + localePath('/'),
    ogImage: 'https://evola-bikes.com/assets/kross-hero.webp',
    twitterCard: 'summary_large_image',
  })
}
