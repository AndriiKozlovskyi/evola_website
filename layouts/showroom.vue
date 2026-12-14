<template>
  <div class="home-page text-white font-sans antialiased min-h-screen flex flex-col selection:bg-brand-accent selection:text-white">
    <HomeHeader />
    <main class="flex-1 flex flex-col items-center px-6 pt-14 pb-24">
      <slot />
    </main>
    <HomeFooter />
    <HomeFloatingCall />
  </div>
</template>

<style scoped>
.home-page {
  font-family: Inter, system-ui, sans-serif;
  background-color: #121011;
}

:deep(:where(h1, h2, h3, h4, h5, h6)) {
  font-family: inherit;
}

:deep(section) {
  scroll-margin-top: 8rem;
}

:deep(.section-label) {
  @apply mb-4 inline-flex rounded-full border border-brand-accent/25 bg-brand-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-accent;
}

:deep(.section-title) {
  @apply text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl;
}
</style>
