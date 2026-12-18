<template>
  <section id="calculator" class="mx-auto w-full max-w-6xl py-6 sm:py-8">
    <h2 class="mb-6 text-center text-2xl font-bold tracking-tight text-white sm:text-3xl">
      {{ t('home.calculator') }}
    </h2>
    <div class="grid gap-4 lg:grid-cols-3">
      <div class="space-y-4 rounded-2xl border border-white/10 bg-brand-surface p-4 sm:p-5 lg:col-span-2">
        <fieldset>
          <legend class="mb-2 font-semibold">{{ t('home.bikeLabel') }}</legend>
          <div class="grid grid-cols-2 gap-2">
            <label v-for="(price, model) in bikes" :key="model">
              <input v-model="bike" class="peer sr-only" type="radio" name="bike" :value="model" />
              <span class="option">
                {{ t('home.' + model) }}
                <strong>{{ price }} zł</strong>
              </span>
            </label>
          </div>
        </fieldset>
        <fieldset>
          <legend class="mb-2 font-semibold">{{ t('home.battery') }}</legend>
          <div class="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <label v-for="(price, ah) in batteries" :key="ah">
              <input v-model="capacity" class="peer sr-only" type="radio" name="battery" :value="ah" />
              <span class="option">
                {{ ah }} Ah
                <strong>+{{ price }} zł</strong>
              </span>
            </label>
          </div>
        </fieldset>
        <label class="flex cursor-pointer flex-wrap items-center gap-2 border-t border-white/10 pt-3 text-sm">
          <input v-model="rack" type="checkbox" class="h-5 w-5 accent-brand-accent" />
          <span class="flex-1">{{ t('home.rackTitle') }}</span>
          <span class="text-brand-accent">+{{ t('home.rackFee') }}</span>
        </label>
      </div>
      <div class="flex flex-col justify-center rounded-2xl border border-brand-accent/40 bg-brand-surface p-4 sm:p-5">
        <div aria-live="polite" aria-atomic="true">
          <h3 class="font-semibold">{{ t('home.weekly') }}</h3>
          <p class="mt-2 text-4xl font-bold tabular-nums text-brand-accent">{{ weekly }} zł</p>
          <p class="mt-2 text-sm text-neutral-400">{{ bikes[bike] }} zł + {{ batteries[capacity] }} zł ({{ capacity }} Ah)</p>
          <p v-if="rack" class="mt-5 border-t border-white/10 pt-4 text-sm text-neutral-300">
            {{ t('home.firstWeek') }}
            <strong class="block text-xl text-white">{{ weekly + rackFee }} zł</strong>
          </p>
        </div>
        <a href="tel:+48718808378" class="mt-4 rounded-xl bg-brand-accent px-4 py-3 text-center font-semibold hover:bg-brand-accentHover">
          {{ t('home.book') }}
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { bikes, batteries, rackFee } from '~/utils/rental'

const { t } = useI18n()
const bike = defineModel({ type: String, required: true })
const capacity = ref('20')
const rack = ref(false)
const weekly = computed(() => bikes[bike.value] + batteries[capacity.value])
</script>

<style scoped>
.option {
  @apply flex cursor-pointer flex-col items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-1 py-2.5 text-sm transition-colors hover:border-brand-accent/50;
}
input:checked + .option {
  @apply border-brand-accent bg-brand-accent/10 text-brand-accent;
}
input:focus-visible + .option {
  @apply ring-2 ring-white;
}
</style>
