// Loga nástrojů a systémů: název v textech → soubor + zda zobrazit i název (u log, která jsou jen značka).
// Zdroje: Simple Icons (CC0), Wikimedia Commons a weby výrobců (ABRA, Money, Helios, Pohoda).
const files = import.meta.glob('./assets/logos/*.{svg,png}', { eager: true, import: 'default' })
const f = (n) => files[Object.keys(files).find((k) => k.split('/').pop().startsWith(n + '.'))]
const MAP = {
  Claude: { src: f('claude'), label: true },
  GPT: { src: f('chatgpt'), label: 'OpenAI' },
  Grok: { src: f('grok-icon'), label: true },
  Gemini: { src: f('googlegemini'), label: 'Gemini' },
  ABRA: { src: f('abra') },
  Pohoda: { src: f('pohoda') },
  'Money S3': { src: f('money') },
  Helios: { src: f('helios') },
  'Microsoft 365': { src: f('microsoft365'), label: true },
  'Google Workspace': { src: f('googleworkspace') },
  Slack: { src: f('slack'), label: true },
  GitLab: { src: f('gitlab'), label: true },
  GitHub: { src: f('github'), label: true },
  'Wells Fargo': { src: f('wellsfargo'), label: true },
  Revolut: { src: f('revolut'), label: true },
  Fio: { src: f('fio') },
  'Air Bank': { src: f('airbank') },
  'M.O.R.T.': { src: f('mort'), label: true },
}
export function logo(name) {
  const key = Object.keys(MAP).find((k) => name === k || name.startsWith(k + ' '))
  if (!key) return null
  const m = MAP[key]
  return { src: m.src, alt: key, label: m.label === true ? key : m.label || '' }
}
