<script setup>
// Kolik stojí rutina: lidé × hodiny týdně × cena hodiny × 46 pracovních týdnů.
// Nic se neodesílá, vše se počítá v prohlížeči.
import { ref, computed } from 'vue'
import { c, locale, fmt, head } from '../composables/useCopy.js'
import { openDemo } from '../composables/useDemo.js'

const WEEKS = 46
const FT = 40 // hodin týdně na plný úvazek
const people = ref(10)
const hours = ref(8)
const rate = ref(450)

const nf = computed(() => new Intl.NumberFormat(locale.value === 'cs' ? 'cs-CZ' : 'en-US', { maximumFractionDigits: 0 }))
const hy = computed(() => people.value * hours.value * WEEKS)
const sum = computed(() => hy.value * (Number(rate.value) || 0))
const fte = computed(() => hy.value / (FT * WEEKS))
const fteTxt = computed(() => (Math.round(fte.value * 10) / 10).toLocaleString(locale.value === 'cs' ? 'cs-CZ' : 'en-US'))
const seats = computed(() => Math.min(40, Math.ceil(fte.value)))
const money = (v) => `${nf.value.format(v)} ${c.value.ca_cur}`
const t = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k])

const copied = ref(false)
async function copy() {
  const txt = t(c.value.ca_txt, { p: people.value, h: hours.value, r: nf.value.format(rate.value), w: WEEKS, sum: money(sum.value), hy: nf.value.format(hy.value), n: fteTxt.value })
  try { await navigator.clipboard.writeText(txt); copied.value = true; setTimeout(() => { copied.value = false }, 1800) } catch { /* bez schránky nic */ }
}
const fill = (v, min, max) => ({ '--p': ((v - min) / (max - min)) * 100 + '%' })
</script>

<template>
  <div class="calc" v-reveal>
    <div class="calc-head">
      <h3 v-html="head(c.ca_title)" />
      <p>{{ c.ca_lead }}</p>
    </div>
    <div class="calc-grid">
      <div class="calc-in">
        <label>
          <span class="cl"><span>{{ c.ca_people }}</span><b>{{ people }} {{ c.ca_people_u }}</b></span>
          <input v-model.number="people" type="range" min="1" max="100" :style="fill(people, 1, 100)">
        </label>
        <label>
          <span class="cl"><span>{{ c.ca_hours }}</span><b>{{ hours }} {{ c.ca_hours_u }}</b></span>
          <input v-model.number="hours" type="range" min="1" max="40" :style="fill(hours, 1, 40)">
        </label>
        <label class="rate">
          <span class="cl"><span>{{ c.ca_rate }}</span></span>
          <span class="rate-row"><input v-model.number="rate" type="number" min="0" step="10" inputmode="numeric"><small>{{ c.ca_rate_u }}</small></span>
        </label>
        <p class="calc-priv">{{ c.ca_priv }}</p>
      </div>

      <div class="calc-out" aria-live="polite">
        <small>{{ c.ca_res }}</small>
        <div class="calc-sum">{{ money(sum) }}</div>
        <p class="calc-h">{{ t(c.ca_hours_y, { h: nf.format(hy), w: WEEKS }) }}</p>
        <div class="calc-seats" aria-hidden="true">
          <i v-for="i in seats" :key="i" class="seat out"><svg viewBox="0 0 16 16"><circle cx="8" cy="5" r="3" /><path d="M2.5 15a5.5 5 0 0 1 11 0z" /></svg></i>
        </div>
        <p class="calc-fte">{{ t(c.ca_fte, { n: fteTxt }) }}</p>
        <p class="calc-back" v-html="fmt(c.ca_back)" />
        <div class="calc-btns">
          <button type="button" class="btn" @click="openDemo()">{{ c.ca_demo }} →</button>
          <button type="button" class="btn light" @click="copy">{{ copied ? '✓ ' + c.ca_copied : c.ca_copy }}</button>
        </div>
      </div>
    </div>
  </div>
</template>
