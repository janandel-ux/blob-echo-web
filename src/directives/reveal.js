// v-reveal: prvek se plynule objeví při scrollu. v-reveal="1" až "3" přidá zpoždění.
const io = typeof IntersectionObserver !== 'undefined'
  ? new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { threshold: 0.12 })
  : null

export const reveal = {
  mounted(el, binding) {
    el.classList.add('rv')
    if (binding.value) el.classList.add('d' + binding.value)
    io ? io.observe(el) : el.classList.add('in')
  },
  unmounted(el) { io && io.unobserve(el) },
}

// Spustí fn jednou, když se prvek objeví na obrazovce.
export function onceVisible(el, fn, threshold = 0.4) {
  const o = new IntersectionObserver((es) => { if (es[0].isIntersecting) { o.disconnect(); fn() } }, { threshold })
  o.observe(el)
  return () => o.disconnect()
}
