<script setup>
// „Z hlavy do echa“: nahoře neuspořádané myšlenky (pootočené, poletují), echo si je
// jednu po druhé vezme a dole je vrátí jako hotové položky v deníku dne.
import { ref, onMounted, onUnmounted } from 'vue'
import Icon from './Icon.vue'
import Wordmark from './Wordmark.vue'
import { c, fmt, head } from '../composables/useCopy.js'

// pevná místa myšlenek v „hlavě“ (x, y v %, natočení)
const SLOTS = [
  { x: 3, y: 7, r: -3 }, { x: 52, y: 12, r: 3 }, { x: 9, y: 39, r: 2 },
  { x: 50, y: 44, r: -2 }, { x: 3, y: 71, r: 2 }, { x: 53, y: 75, r: -3 },
]
const box = ref(null)
const dot = ref(null)
const chips = ref(SLOTS.map((s, i) => ({ ...s, n: i, state: 'idle', style: {} })))
const log = ref([])
const count = ref(0)
const pulse = ref(0)
let next = SLOTS.length, slot = 0, timer, io, uid = 0
const reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

function step() {
  const list = c.value.scan
  const ch = chips.value[slot]
  const el = box.value?.querySelector(`[data-slot="${slot}"]`)
  const d = box.value?.querySelector('.mind-dot')
  if (!el || !d) return
  const a = el.getBoundingClientRect(), b = d.getBoundingClientRect()
  const dx = b.left + b.width / 2 - (a.left + a.width / 2)
  const dy = b.top + b.height / 2 - (a.top + a.height / 2)
  ch.state = 'go'
  ch.style = { transform: `translate(${dx}px, ${dy}px) rotate(0deg) scale(.15)` }
  const item = list[ch.n % list.length]
  const s = slot
  setTimeout(() => {
    pulse.value++
    count.value++
    log.value.unshift({ id: uid++, t: item })
    if (log.value.length > 3) log.value.pop()
    const back = chips.value[s]
    back.n = next++
    back.state = 'hide'
    back.style = {}
    setTimeout(() => { back.state = 'idle' }, 900)
  }, 750)
  slot = (slot + 1) % SLOTS.length
}

onMounted(() => {
  if (reduced) {
    log.value = c.value.scan.slice(0, 3).map((t) => ({ id: uid++, t }))
    return
  }
  io = new IntersectionObserver(([e]) => {
    clearInterval(timer)
    if (e.isIntersecting) { step(); timer = setInterval(step, 2400) }
  }, { threshold: 0.3 })
  io.observe(box.value)
})
onUnmounted(() => { clearInterval(timer); io?.disconnect() })
</script>

<template>
  <section class="band problem">
    <div class="wrap split">
      <div>
        <span class="pill" v-reveal>{{ c.p_pill }}</span>
        <h2 v-reveal="1" v-html="head(c.p_title)" />
        <p class="lead" v-reveal="2" v-html="fmt(c.p_lead)" />
      </div>

      <div ref="box" class="mind" aria-hidden="true">
        <div class="mind-cloud">
          <span class="mind-tag">{{ c.p_mind }}</span>
          <span
            v-for="(ch, i) in chips" :key="i" :data-slot="i" class="thought" :class="ch.state"
            :style="{ left: ch.x + '%', top: ch.y + '%', '--r': ch.r + 'deg', '--d': (i * 0.7) + 's', ...ch.style }"
          >{{ c.scan[ch.n % c.scan.length][0] }}</span>
        </div>

        <div class="mind-echo">
          <span :key="pulse" class="mind-dot"><Wordmark size="20px" light /></span>
        </div>

        <div class="mind-log">
          <div class="ml-head"><span>{{ c.p_log }}</span><b>{{ count }}</b></div>
          <TransitionGroup tag="ul" name="ml">
            <li v-for="it in log" :key="it.id">
              <span class="sc-check">✓</span><span class="ml-t" v-html="fmt(it.t[1])" /><Icon :name="it.t[2]" lite />
            </li>
          </TransitionGroup>
        </div>
      </div>
    </div>
  </section>
</template>
