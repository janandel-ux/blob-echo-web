<script setup>
// „Týden zpátky“: jak velký je tým a kolik z týdne tvoří rutina. Na týdnu (5 dní × 8 h)
// se rutinní hodiny přesunou k echu; výsledek je čas a počet lidí, ne peníze.
import { ref, computed } from 'vue'
import { c, locale, fmt, head } from '../composables/useCopy.js'
import { openDemo } from '../composables/useDemo.js'

const WEEKS = 46
const TEAMS = [5, 10, 25, 50, 100]
const SHARES = [20, 30, 40, 50]
const team = ref(10)
const share = ref(30)
const handed = ref(true) // přepínač: rutina u lidí / u echa

const nf = computed(() => new Intl.NumberFormat(locale.value === 'cs' ? 'cs-CZ' : 'en-US', { maximumFractionDigits: 0 }))
const routineH = computed(() => Math.round(40 * share.value / 100)) // hodin z 40 v týdnu
const hoursYear = computed(() => team.value * 40 * share.value / 100 * WEEKS)
const people = computed(() => (team.value * share.value / 100))
const peopleTxt = computed(() => (Math.round(people.value * 10) / 10).toLocaleString(locale.value === 'cs' ? 'cs-CZ' : 'en-US'))
const t = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k])

// 40 bloků týdne; rutina rozložená rovnoměrně do dnů (konec každého dne)
const blocks = computed(() => {
  const per = routineH.value / 5
  return Array.from({ length: 5 }, (_, d) => {
    const r = Math.round(per * (d + 1)) - Math.round(per * d)
    return Array.from({ length: 8 }, (_, h) => h >= 8 - r)
  })
})
</script>

<template>
  <div class="wk" v-reveal>
    <div class="wk-head">
      <h3 v-html="head(c.wk_title)" />
      <p v-html="fmt(c.wk_lead)" />
    </div>

    <div class="wk-card">
      <div class="wk-controls">
        <div class="wk-q">
          <span>{{ c.wk_team }}</span>
          <div class="wk-chips">
            <button v-for="n in TEAMS" :key="n" type="button" :class="{ on: team === n }" @click="team = n">{{ n }}</button>
          </div>
        </div>
        <div class="wk-q">
          <span>{{ c.wk_share }}</span>
          <div class="wk-chips">
            <button v-for="s in SHARES" :key="s" type="button" :class="{ on: share === s }" @click="share = s">{{ s }} %</button>
          </div>
        </div>
      </div>

      <div class="wk-body">
        <!-- týden jednoho člověka -->
        <div class="wk-week" :class="{ handed }" aria-hidden="true">
          <div v-for="(day, d) in blocks" :key="d" class="wk-day">
            <small>{{ c.wk_days[d] }}</small>
            <i v-for="(r, h) in day" :key="h" :class="{ r }" :style="{ transitionDelay: (d * 60 + h * 20) + 'ms' }" />
          </div>
          <div class="wk-leg">
            <span><i /> {{ c.wk_leg[0] }}</span>
            <span><i class="r" /> {{ handed ? c.wk_leg[2] : c.wk_leg[1] }}</span>
          </div>
          <button type="button" class="wk-toggle" @click="handed = !handed">
            <span :class="{ on: !handed }">{{ c.wk_tog[0] }}</span><span :class="{ on: handed }">{{ c.wk_tog[1] }}</span>
          </button>
        </div>

        <!-- výsledek v čase a lidech -->
        <div class="wk-out" aria-live="polite">
          <small>{{ c.wk_res }}</small>
          <div class="wk-big">{{ nf.format(hoursYear) }} <span>{{ c.wk_h }}</span></div>
          <p>{{ t(c.wk_sub, { r: routineH }) }}</p>
          <div class="wk-people">
            <b>≈ {{ peopleTxt }}</b><span>{{ c.wk_ppl }}</span>
          </div>
          <p class="wk-note">{{ c.wk_note }}</p>
          <button type="button" class="btn orange" @click="openDemo()">{{ c.wk_cta }} →</button>
        </div>
      </div>
    </div>
  </div>
</template>
