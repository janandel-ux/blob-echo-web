// Souhlas s cookies. Ukládá se do localStorage, aby se lišta neukazovala znovu.
// Nezbytné cookies (jazyk, tato volba) jsou vždy zapnuté, ostatní jen se souhlasem.
// Až přibude analytika nebo reklama, spouštějte ji jen když consent.value.analytics / marketing === true.
import { ref } from 'vue'

const KEY = 'echo-consent'
const VERSION = 1

function load() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY))
    if (v && v.version === VERSION) return v
  } catch {}
  return null
}

const saved = load()
export const consent = ref(saved ?? { necessary: true, analytics: false, marketing: false })
export const bannerOpen = ref(!saved)
export const settingsOpen = ref(false)

export function saveConsent(choice) {
  consent.value = { necessary: true, analytics: !!choice.analytics, marketing: !!choice.marketing }
  localStorage.setItem(KEY, JSON.stringify({ ...consent.value, version: VERSION, date: new Date().toISOString() }))
  bannerOpen.value = false
  settingsOpen.value = false
}

export const acceptAll = () => saveConsent({ analytics: true, marketing: true })
export const rejectAll = () => saveConsent({ analytics: false, marketing: false })
export function reopenConsent(e) {
  e?.preventDefault?.()
  bannerOpen.value = true
  settingsOpen.value = true
}
