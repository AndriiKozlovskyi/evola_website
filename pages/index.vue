<template>
  <div class="contents">
    <HomeHero />
    <HomeFleet @select="bike = $event" />
    <HomeBenefits />
    <HomeCalculator v-model="bike" />
    <HomeHowItWorks />
    <HomeFaq />
    <HomeContact />
  </div>
</template>

<script setup>
definePageMeta({ layout: 'showroom' })
const bike = ref('city')
useHomeSeo()
</script>
