<template>
  <section :class="showroom ? 'w-full max-w-4xl py-16' : 'py-16 sm:py-24'">
    <div :class="{ 'max-w-screen-xl mx-auto px-4 sm:px-6': !showroom }">


      <div class="text-center mb-10 sm:mb-14">
        <div class="mb-5 mx-auto inline-flex" :class="showroom ? 'rounded-full border border-brand-accent/25 bg-brand-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-accent' : 'label-pill'">{{ $t(`${namespace}.kicker`) }}</div>
        <h2 class="mb-4 text-white" :class="showroom ? 'text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight' : 'text-3xl sm:text-4xl lg:text-5xl font-black'">
          {{ $t(`${namespace}.title`) }}
        </h2>
        <p class="max-w-xl mx-auto text-base" :class="showroom ? 'text-neutral-400' : 'text-[#8fa3bb]'">
          {{ $t(`${namespace}.description`) }}
        </p>
      </div>

      <!-- FAQ items -->
      <div class="max-w-3xl mx-auto flex flex-col gap-3">
        <div
          v-for="item in faqItems"
          :key="item.key"
          class="rounded-2xl overflow-hidden"
          :class="showroom ? ['bg-brand-surface border', openKey === item.key ? 'border-brand-accent/40' : 'border-white/10'] : 'card-premium'"
        >
          <button
            type="button"
            class="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left"
            :id="namespace + '-q-' + item.key"
            :aria-controls="namespace + '-a-' + item.key"
            :aria-expanded="openKey === item.key"
            @click="toggle(item.key)"
          >
            <span class="text-sm sm:text-base font-bold text-white">{{ item.question }}</span>
            <svg
              class="w-5 h-5 flex-shrink-0 text-brand-accent transition-transform duration-200"
              :class="openKey === item.key ? 'rotate-45' : ''"
              fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
            </svg>
          </button>
          <div v-show="openKey === item.key" role="region" :id="namespace + '-a-' + item.key"
            :aria-labelledby="namespace + '-q-' + item.key" class="px-5 sm:px-6 pb-5 sm:pb-6 -mt-1">
            <p class="text-sm leading-relaxed" :class="showroom ? 'text-neutral-400' : 'text-[#8fa3bb]'">{{ item.answer }}</p>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps({
  showroom: Boolean,
  namespace: { type: String, required: true },
  itemKeys: { type: Array, required: true }
})

const { t } = useI18n()

const faqItems = computed(() => props.itemKeys.map((key) => ({
  key,
  question: t(`${props.namespace}.items.${key}.question`),
  answer: t(`${props.namespace}.items.${key}.answer`)
})))

const openKey = ref(props.itemKeys[0])

function toggle(key) {
  openKey.value = openKey.value === key ? null : key
}

useHead(() => ({
  script: [
    {
      key: `faq-ld-${props.namespace}`,
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqItems.value.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer }
        }))
      })
    }
  ]
}))
</script>
