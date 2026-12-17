<script setup>
// Běžná kancelář vs. kancelář s echem: 100 lidí v odděleních a tři pohledy.
// Čísla jsou odhad (model), na webu tak i označená.
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { c, fmt, head } from '../composables/useCopy.js'
import RoutineCalc from './RoutineCalc.vue'

// [lidí, násobek výkonu, kolik lidí se uvolní] – pořadí odpovídá c.of_depts
const D = [[20, 3, 10], [20, 2, 10], [10, 5, 8], [10, 3, 8], [10, 5, 8], [10, 2, 5], [10, 2, 5], [4, 2, 2], [4, 2, 2], [2, 1, 0]]
const SPAN = [2, 2, 1, 1, 1, 1, 1, 1, 1, 1]
const MODES = ['now', 'more', 'refocus']
const mode = ref('now')
const freed = D.reduce((s, d) => s + d[2], 0) // 58
const mult = (D.reduce((s, d) => s + d[0] * d[1], 0) / 100).toFixed(1) // 2.9

const depts = computed(() => D.map(([n, x, f], i) => ({ name: c.value.of_depts[i], n, x, f, span: SPAN[i] })))
const m = computed(() => c.value.of_modes[MODES.indexOf(mode.value)])
const big = computed(() => ({ now: '100', more: `≈${mult.replace('.', c.value.of_dec)}×`, refocus: `${100 - freed} + ${freed}` }[mode.value]))

let timer, touched = false
const pick = (k) => { touched = true; clearInterval(timer); mode.value = k }
const root = ref(null)
let io
onMounted(() => {
  io = new IntersectionObserver(([e]) => {
    clearInterval(timer)
    if (e.isIntersecting && !touched) timer = setInterval(() => { mode.value = MODES[(MODES.indexOf(mode.value) + 1) % 3] }, 4200)
  }, { threshold: 0.35 })
  io.observe(root.value)
})
onUnmounted(() => { clearInterval(timer); io?.disconnect() })
</script>

<template>
  <section id="office" ref="root" class="band office">
    <div class="wrap">
      <div class="center">
        <span class="pill" v-reveal>{{ c.of_pill }}</span>
        <h2 v-reveal="1" v-html="head(c.of_title)" />
        <p class="lead" v-reveal="2" v-html="fmt(c.of_lead)" />
      </div>

      <div class="of" :class="'of-' + mode" v-reveal>
        <div class="hm-tabs of-tabs" role="tablist">
          <button v-for="(k, i) in MODES" :key="k" role="tab" :aria-selected="mode === k" :class="{ on: mode === k }" @click="pick(k)">
            <b>{{ c.of_modes[i][0] }}</b><small>{{ c.of_modes[i][1] }}</small>
          </button>
        </div>

        <div class="of-body">
          <!-- půdorys: 100 lidí po odděleních -->
          <div class="of-plan" aria-hidden="true">
            <div v-for="d in depts" :key="d.name" class="of-dept" :style="{ gridColumn: 'span ' + d.span }">
              <div class="of-head">
                <span>{{ d.name }}</span>
                <b v-if="mode === 'now'">{{ d.n }}</b>
                <b v-else-if="mode === 'more'" class="of-x">{{ d.x > 1 ? d.x + '×' : '–' }}</b>
                <b v-else class="of-f">{{ d.n - d.f }}<span v-if="d.f" class="of-plus">+{{ d.f }}</span></b>
              </div>
              <div class="of-seats" :class="{ wide: d.span === 2 }">
                <i
                  v-for="j in d.n" :key="j" class="seat"
                  :class="{ out: mode === 'refocus' && j > d.n - d.f, boost: mode === 'more' && d.x > 1 }"
                  :style="{ transitionDelay: (j * 12) + 'ms', '--x': d.x }"
                ><svg viewBox="0 0 16 16"><circle cx="8" cy="5" r="3" /><path d="M2.5 15a5.5 5 0 0 1 11 0z" /></svg></i>
              </div>
            </div>
          </div>

          <!-- shrnutí pohledu -->
          <Transition name="capfade" mode="out-in">
            <div :key="mode" class="of-sum">
              <div class="of-big">{{ big }}</div>
              <h3 v-html="head(m[2])" />
              <p v-html="fmt(m[3])" />
              <div class="of-legend">
                <span><i class="seat" /> {{ c.of_leg[0] }}</span>
                <span v-if="mode === 'refocus'"><i class="seat out" /> {{ c.of_leg[1] }}</span>
              </div>
            </div>
          </Transition>
        </div>
        <p class="of-note">{{ c.of_note }}</p>
      </div>

      <RoutineCalc />
    </div>
  </section>
</template>
