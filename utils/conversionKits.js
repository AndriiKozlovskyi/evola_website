export const conversionKits = [
  { name: 'Lite', voltage: 36, power: '250 W', price: 1200 },
  { name: 'Base', voltage: 48, power: '500 W', price: 1500 },
  { name: 'Turbo', voltage: 48, power: '1000–1500 W', price: 1600 },
]

export function conversionTotal(kit, battery) {
  if (battery && kit.voltage !== 48) return null
  return kit.price + (battery?.buyPrice ?? 0)
}
