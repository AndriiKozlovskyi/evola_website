<template>
  <div v-editable="blok">
    <!-- Hero image with overlay -->
    <div class="relative w-full overflow-hidden" style="max-height: 520px;">
      <picture>
        <source
          media="(min-width: 768px)"
          :srcset="`${image}?fit=max&w=1200&h=800&q=80`"
        />
        <source
          media="(max-width: 767px)"
          :srcset="`${image}?fit=max&w=600&h=400&q=75`"
        />
        <img
          :src="image"
          :alt="blok.image?.alt || blok.title"
          class="w-full object-cover"
          width="1200"
          height="800"
          fetchpriority="high"
        />
      </picture>
      <!-- gradient fade to site background -->
      <div class="absolute inset-0 pointer-events-none" style="background: linear-gradient(to bottom, transparent 50%, var(--bg) 100%);"></div>
      <!-- side glows -->
      <div class="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-20 pointer-events-none" style="background: radial-gradient(circle, #ff4006 0%, transparent 70%); transform: translate(30%, -30%);"></div>
    </div>

    <!-- Article body -->
    <div class="max-w-screen-md mx-auto px-4 sm:px-6 pb-16 sm:pb-24 -mt-8 relative z-10">
      <!-- Breadcrumb / kicker -->
      <div class="label-pill mb-6 inline-flex">
        <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M19 20H5a2 2 0 01-2-2V7a2 2 0 012-2h4l2-3h4l2 3h4a2 2 0 012 2v11a2 2 0 01-2 2z" />
        </svg>
        <NuxtLink to="/blog">Блог</NuxtLink>
      </div>

      <h1
        class="text-3xl sm:text-4xl md:text-5xl font-black leading-tight mb-5"
        style="color: var(--text-1); letter-spacing: -0.03em;"
      >{{ blok.title }}</h1>

      <p class="text-base sm:text-lg leading-relaxed mb-6" style="color: var(--text-2);">
        {{ blok.description }}
      </p>

      <!-- Author row -->
      <div class="flex items-center gap-2 mb-8 pb-8" style="border-bottom: 1px solid var(--border);">
        <span class="icon-dot flex-shrink-0"></span>
        <span class="text-sm" style="color: var(--text-3);">
          Автор <strong style="color: var(--accent); font-weight: 700;">{{ blok.author }}</strong>
        </span>
      </div>

      <aside v-if="isGuide" class="mb-8 rounded-xl border border-white/10 bg-brand-surface p-5 text-sm leading-relaxed">
        <strong>Для поездок по дорогам Польши</strong>
        <p class="mt-2">В статье встречаются примеры мощных моделей, которые не соответствуют требованиям к обычному велосипеду. Для вспомогательного электропривода важны включение от педалей, напряжение до 48 В и номинальная непрерывная мощность до 250 Вт. Мощность должна плавно снижаться до нуля при превышении 25 км/ч.</p>
        <a class="mt-2 inline-block text-brand-accent underline" href="https://malopolska.policja.gov.pl/krk/aktualnosci/aktualnosci/69503%2CBezpieczenstwo-rowerzystow-na-drodze.html">Требования польской полиции к велосипедам</a>
      </aside>
      <div
        v-html="articleBody"
        class="prose prose-invert prose-sm sm:prose-base max-w-none
               prose-headings:font-black prose-headings:tracking-tight
               prose-a:text-brand-accent prose-a:no-underline hover:prose-a:underline
               prose-strong:text-white
               prose-code:text-brand-accent prose-code:bg-white/5 prose-code:rounded prose-code:px-1
               prose-blockquote:border-l-brand-accent prose-blockquote:text-[#8fa3bb]
               prose-hr:border-white/10"
      ></div>
      <section v-if="conclusion" class="mt-6">
        <h2 class="mb-3 text-2xl font-bold">Итог</h2>
        <p class="whitespace-pre-line leading-relaxed">{{ conclusion }}</p>
      </section>
      <nav v-if="isGuide" class="mt-8 flex flex-wrap gap-5 font-semibold text-brand-accent">
        <NuxtLink to="/">Сравнить велосипеды в аренду</NuxtLink>
        <NuxtLink to="/batteries">Подобрать батарею</NuxtLink>
        <NuxtLink to="/conversion">Установить электропривод</NuxtLink>
      </nav>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({ blok: Object })
const route = useRoute()
const isGuide = computed(() => route.path.endsWith('/blog/kak-vybrat-elektrovelosiped'))
const image = computed(() => (props.blok.image?.filename || props.blok.image || '').replace(/^\/\//, 'https://'))
// The current CMS entry ends with an unfinished image tag followed by plain text.
// Once fixed upstream, the complete HTML passes through unchanged.
const brokenTail = computed(() => isGuide.value && props.blok.content?.match(/<img src="https:\/\/a\.\s+Итог\s+([^<>]+)$/))
const articleBody = computed(() => brokenTail.value ? props.blok.content.slice(0, brokenTail.value.index) : props.blok.content)
const conclusion = computed(() => brokenTail.value?.[1].trim())
useSeoMeta({
  title: () => props.blok.title + ' | Evola Bikes',
  description: () => props.blok.description,
  ogTitle: () => props.blok.title,
  ogDescription: () => props.blok.description,
  ogType: 'article',
  ogImage: () => image.value,
  twitterImage: () => image.value,
})
</script>

<style scoped>
img {
  max-width: 100%;
  height: auto;
  aspect-ratio: 3/2;
}
</style>
