<template>
  <section class="w-full max-w-4xl mx-auto py-16" data-purpose="faq-section">
    <div class="text-center max-w-2xl mx-auto mb-12">
      <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/25 text-brand-accent text-xs font-semibold uppercase tracking-wider mb-4">{{ t('home.faq') }}</div>
      <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">{{ t('home.faqTitle') }}</h2>
    </div>
    <div class="space-y-3">
      <details name="rental-faq" class="group rounded-2xl bg-brand-surface border border-white/10 p-5 open:border-brand-accent/40 transition-colors" open="">
        <summary class="flex items-center justify-between cursor-pointer list-none font-semibold text-white text-base">
          <span>{{ t('home.depositQuestion') }}</span>
          <span class="text-brand-accent text-xl font-bold group-open:rotate-45 transition-transform">+</span>
        </summary>
        <p class="mt-3 text-sm text-neutral-400 leading-relaxed">{{ t('home.depositAnswer') }}</p>
      </details>
      <details name="rental-faq" class="group rounded-2xl bg-brand-surface border border-white/10 p-5 open:border-brand-accent/40 transition-colors">
        <summary class="flex items-center justify-between cursor-pointer list-none font-semibold text-white text-base">
          <span>{{ t('home.serviceQuestion') }}</span>
          <span class="text-brand-accent text-xl font-bold group-open:rotate-45 transition-transform">+</span>
        </summary>
        <p class="mt-3 text-sm text-neutral-400 leading-relaxed">{{ t('home.serviceAnswer') }}</p>
      </details>
      <details name="rental-faq" class="group rounded-2xl bg-brand-surface border border-white/10 p-5 open:border-brand-accent/40 transition-colors">
        <summary class="flex items-center justify-between cursor-pointer list-none font-semibold text-white text-base">
          <span>{{ t('home.documentsQuestion') }}</span>
          <span class="text-brand-accent text-xl font-bold group-open:rotate-45 transition-transform">+</span>
        </summary>
        <p class="mt-3 text-sm text-neutral-400 leading-relaxed">{{ t('home.documentsAnswer') }}</p>
      </details>
      <details name="rental-faq" class="group rounded-2xl bg-brand-surface border border-white/10 p-5 open:border-brand-accent/40 transition-colors">
        <summary class="flex items-center justify-between cursor-pointer list-none font-semibold text-white text-base">
          <span>{{ t('home.purchaseQuestion') }}</span>
          <span class="text-brand-accent text-xl font-bold group-open:rotate-45 transition-transform">+</span>
        </summary>
        <p class="mt-3 text-sm text-neutral-400 leading-relaxed">{{ t('home.purchaseAnswer') }}</p>
      </details>
    </div>
  </section>
</template>

<script setup>
const { t } = useI18n()
</script>
