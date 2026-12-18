<script setup lang="ts">
import 'leaflet/dist/leaflet.css'
import type { Map as LeafletMap } from 'leaflet'

const props = defineProps<{
  locations: { address: string, lat: number, lng: number, approximate?: boolean }[]
}>()
const { t } = useI18n()
const container = ref<HTMLDivElement>()
const failed = ref(false)
let map: LeafletMap | undefined
let observer: IntersectionObserver | undefined
let resize: ResizeObserver | undefined

async function showMap() {
  try {
    const L = await import('leaflet')
    if (!container.value) return
    const view = L.map(container.value, {
      scrollWheelZoom: false, zoomSnap: 0.25, minZoom: 10, maxZoom: 19,
    })
    map = view
    const tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(view)
    let loaded = false
    tiles.on('tileload', () => { loaded = true })
    tiles.once('load', () => { if (!loaded) failed.value = true })

    const bounds = L.latLngBounds(props.locations.map(({ lat, lng }) => L.latLng(lat, lng)))
    props.locations.forEach(({ address, lat, lng, approximate }, index) => {
      const position = L.latLng(lat, lng)
      const label = approximate ? t('bikeService.approximate') : address
      const west = lng < bounds.getCenter().lng
      if (approximate) {
        L.circle(position, {
          radius: 800, color: '#cf132c', weight: 2, dashArray: '5 5', fillOpacity: 0.12,
          interactive: false,
        }).addTo(view)
      }
      const icon = L.divIcon({
        className: 'repair-pin', html: String(index + 1), iconSize: [34, 34],
      })
      const marker = L.marker(position, { icon, title: address + (approximate ? ' · ' + label : '') }).addTo(view)
      marker.bindTooltip(label, {
        permanent: true, direction: west ? 'right' : 'left',
        offset: [west ? 16 : -16, 0],
        className: 'repair-label', opacity: 1,
      })
      marker.on('click', () => view.setView(position, approximate ? 14 : 17))
    })
    const fit = () => {
      view.invalidateSize()
      view.fitBounds(bounds, { padding: [48, 68], maxZoom: 15 })
    }
    fit()
    resize = new ResizeObserver(fit)
    resize.observe(container.value)
  } catch {
    failed.value = true
  }
}

onMounted(() => {
  observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return
    observer?.disconnect()
    showMap()
  }, { rootMargin: '350px' })
  observer.observe(container.value!)
})
onBeforeUnmount(() => {
  observer?.disconnect()
  resize?.disconnect()
  map?.remove()
})
</script>

<template>
  <div v-show="!failed" ref="container" role="region" :aria-label="t('bikeService.locations')"
    class="repair-map relative isolate z-0 mt-6 h-80 w-full overflow-hidden rounded-2xl border border-white/10 md:h-96" />
</template>

<style scoped>
.repair-map {
  background: #1b191a;
  color-scheme: dark;
}
/* Keep markers, labels and controls outside the basemap filter. */
.repair-map :deep(.leaflet-tile-pane) {
  filter: invert(1) hue-rotate(180deg) saturate(0.35) contrast(0.86);
}
.repair-map :deep(.leaflet-bar) {
  border: 1px solid #ffffff30;
  border-radius: 10px;
  overflow: hidden;
}
.repair-map :deep(.leaflet-bar a) {
  background: #1b191a;
  border-color: #ffffff30;
  color: white;
}
.repair-map :deep(.leaflet-bar a:hover),
.repair-map :deep(.leaflet-bar a:focus-visible) {
  background: #403b3d;
}
.repair-map :deep(.leaflet-bar a.leaflet-disabled) {
  color: #999;
  background: #242123;
}
.repair-map :deep(.leaflet-control-attribution) {
  background: #121011e6;
  color: #ddd;
}
.repair-map :deep(.leaflet-control-attribution a) {
  color: white;
  text-decoration: underline;
}
:deep(.repair-pin) {
  @apply grid place-items-center rounded-full border-[3px] border-white bg-brand-accent text-base font-bold text-white shadow-lg;
}
:deep(.repair-label) {
  @apply rounded-lg border-0 bg-neutral-900 px-2 py-1 font-semibold text-white shadow-md;
}
:deep(.repair-label::before) {
  display: none;
}
</style>
