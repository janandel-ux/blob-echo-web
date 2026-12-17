// Lehké i18n: texty jsou v src/locales/<jazyk>.json, jazyk se pamatuje v ?lang= a localStorage.
import { ref, computed, watchEffect } from 'vue'
import en from '../locales/en.json'
import cs from '../locales/cs.json'

const messages = { en, cs }
export const LOCALES = Object.keys(messages)

function pickLocale() {
  const q = new URLSearchParams(location.search).get('lang')
  if (LOCALES.includes(q)) return q
  const saved = localStorage.getItem('echo-lang')
  if (LOCALES.includes(saved)) return saved
  const nav = (navigator.language || '').toLowerCase()
  return nav.startsWith('cs') || nav.startsWith('sk') ? 'cs' : 'en'
}

export const locale = ref(pickLocale())
export const c = computed(() => messages[locale.value])

watchEffect(() => {
  document.documentElement.lang = locale.value
  document.title = c.value.meta_title
  localStorage.setItem('echo-lang', locale.value)
})

export function setLocale(l) {
  locale.value = l
  const u = new URL(location.href)
  u.searchParams.set('lang', l)
  history.replaceState(null, '', u)
}

// Slovo "echo" vždy malým písmem a zvýrazněné.
export const fmt = (s) => String(s ?? '').replace(/\b[Ee]cho(s?)\b/g, (_, x) => `<span class="e">echo${x}</span>`)
// Nadpisy: zvýraznění + bez tečky na konci.
export const head = (s) => fmt(s).replace(/\.((?:\s|<\/[^>]+>)*)$/, '$1')
