<script setup>
// Samostatný příběh: data zůstávají u vás. Tři varianty provozu (cloud / kombinace / jen u vás)
// se schématem, kde se ukazuje, co je u vás doma a co v cloudu. Pod tím: postavíme vám HW.
import { ref, computed, onMounted, onUnmounted } from 'vue'
import Icon from './Icon.vue'
import Wordmark from './Wordmark.vue'
import { c, fmt, head } from '../composables/useCopy.js'
import { openDemo } from '../composables/useDemo.js'

const MODES = ['cloud', 'hybrid', 'local']
const mode = ref('local')
const m = computed(() => c.value.hm_modes[MODES.indexOf(mode.value)])

// kde je který prvek schématu: 'in' = u vás, 'out' = v cloudu
const PLACE = {
  cloud: { you: 'in', echo: 'out', data: 'out', models: 'out' },
  hybrid: { you: 'in', echo: 'in', data: 'in', models: 'out' },
  local: { you: 'in', echo: 'in', data: 'in', models: 'in' },
}
const ITEMS = [['you', 'users'], ['echo', 'cpu'], ['data', 'file'], ['models', 'sparkle']]
const slotOf = (key) => {
  const side = PLACE[mode.value][key]
  const same = ITEMS.filter(([k]) => PLACE[mode.value][k] === side).map(([k]) => k)
  return { side, i: same.indexOf(key), n: same.length }
}

// dokud uživatel neklikne, varianty se samy pomalu střídají
let timer, touched = false
const pick = (k) => { touched = true; clearInterval(timer); mode.value = k }
onMounted(() => {
  timer = setInterval(() => { if (!touched) mode.value = MODES[(MODES.indexOf(mode.value) + 1) % 3] }, 5200)
})
onUnmounted(() => clearInterval(timer))
</script>

<template>
  <section id="yours" class="band yours">
    <div class="wrap">
      <div class="center">
        <span class="pill" v-reveal><Icon name="lock" raw /> {{ c.hm_pill }}</span>
        <h2 v-reveal="1" v-html="head(c.hm_title)" />
        <p class="lead" v-reveal="2" v-html="fmt(c.hm_lead)" />
      </div>

      <div class="hm" v-reveal>
        <div class="hm-tabs" role="tablist">
          <button
            v-for="(k, i) in MODES" :key="k" role="tab" :aria-selected="mode === k" :class="{ on: mode === k }"
            @click="pick(k)"
          >
            <b>{{ c.hm_modes[i][0] }}</b><small>{{ c.hm_modes[i][1] }}</small>
          </button>
        </div>

        <div class="hm-body">
          <!-- schéma: vlevo „u vás“, vpravo „cloud“ -->
          <div class="hm-map" :class="'m-' + mode" aria-hidden="true">
            <div class="zone z-in"><span class="z-tag"><Icon name="key" raw /> {{ c.hm_in }}</span></div>
            <div class="zone z-out"><span class="z-tag"><Icon name="cloud" raw /> {{ c.hm_out }}</span></div>
            <div class="hm-link"><span>{{ m[4] }}</span></div>
            <div
              v-for="([k, ic], j) in ITEMS" :key="k" class="hm-item" :class="['it-' + k, slotOf(k).side]"
              :style="{ '--i': slotOf(k).i, '--n': slotOf(k).n }"
            >
              <span class="hm-ico"><Icon :name="ic" raw /></span>
              <span v-if="k === 'echo'"><Wordmark size="15px" /></span>
              <span v-else>{{ c.hm_items[j === 0 ? 2 : j - 2] }}</span>
            </div>
          </div>

          <!-- popis zvolené varianty -->
          <Transition name="capfade" mode="out-in">
            <div :key="mode" class="hm-text">
              <h3 v-html="head(m[2])" />
              <p v-html="fmt(m[3])" />
              <ul><li v-for="t in m[5]" :key="t"><span class="sc-check">✓</span><span v-html="fmt(t)" /></li></ul>
              <div class="hm-for"><small>{{ c.hm_for }}</small> {{ m[6] }}</div>
            </div>
          </Transition>
        </div>
      </div>

      <!-- postavíme vám to -->
      <div id="start" class="hw">
        <div class="hw-head" v-reveal>
          <h3 v-html="head(c.hw_title)" />
          <p v-html="fmt(c.hw_lead)" />
        </div>
        <ol class="hw-steps">
          <li v-for="([ic, t, d], i) in c.hw_steps" :key="t" v-reveal="i || undefined">
            <span class="hw-n">{{ i + 1 }}</span><Icon :name="ic" lite />
            <b v-html="head(t)" /><p v-html="fmt(d)" />
          </li>
        </ol>
        <div class="hw-around" v-reveal>
          <small>{{ c.hw_around }}</small>
          <span v-for="[ic, t] in c.sup" :key="t"><Icon :name="ic" raw />{{ t }}</span>
        </div>
        <div class="hw-cta" v-reveal><button class="btn" @click="openDemo()">{{ c.hw_cta }} →</button></div>
      </div>
    </div>
  </section>
</template>
