/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './storyblok/**/*.{html,js,ts,vue}',
    './nuxt.config.{js,ts}',
    './app.vue'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0a0e14',
          surface: '#1b191a',
          accentHover: '#d52e00',
          bg:     '#080e1a',
          card:   '#0d1626',
          accent: '#ff4006',
          bright: '#ff6036',
        }
      },
      boxShadow: {
        'glow-sm': '0 0 16px rgba(255,64,6,0.18)',
        'glow':    '0 0 30px rgba(255,64,6,0.22)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')]
}

