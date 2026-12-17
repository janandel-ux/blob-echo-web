// Lehké i18n: texty jsou v src/locales/<jazyk>.json, jazyk je v adrese (?lang=cs), výchozí angličtina.
import { ref, computed, watchEffect } from 'vue'
import en from '../locales/en.json'
import cs from '../locales/cs.json'

const messages = { en, cs }
export const LOCALES = Object.keys(messages)

// Výchozí jazyk je vždy angličtina. Čeština jen přes přepínač CZ nebo odkaz ?lang=cs.
function pickLocale() {
  const q = new URLSearchParams(location.search).get('lang')
  return LOCALES.includes(q) ? q : 'en'
}

export const locale = ref(pickLocale())
export const c = computed(() => messages[locale.value])

watchEffect(() => {
  document.documentElement.lang = locale.value
  document.title = c.value.meta_title
})

export function setLocale(l) {
  locale.value = l
  const u = new URL(location.href)
  if (l === 'en') u.searchParams.delete('lang')
  else u.searchParams.set('lang', l)
  history.replaceState(null, '', u)
}

// Slovo "echo" vždy malým písmem a zvýrazněné.
export const fmt = (s) => String(s ?? '').replace(/\b[Ee]cho(s?)\b/g, (_, x) => `<span class="e">echo${x}</span>`)
// Nadpisy: zvýraznění + bez tečky na konci.
export const head = (s) => fmt(s).replace(/\.((?:\s|<\/[^>]+>)*)$/, '$1')
// Varianta se zachovaným velkým „Echo“ (sekce o provozu Echo Brain).
export const fmtK = (s) => String(s ?? '').replace(/\b([Ee])cho(s?)\b/g, (_, e, x) => `<span class="e">${e}cho${x}</span>`)
export const headK = (s) => fmtK(s).replace(/\.((?:\s|<\/[^>]+>)*)$/, '$1')
