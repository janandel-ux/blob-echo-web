<script setup>
import { ref, watch, onUnmounted } from 'vue'
import Icon from './Icon.vue'
import { c, fmt, head } from '../composables/useCopy.js'

// Značky v tabulce jako SVG, aby byly přesně uprostřed výplně.
const MK = {
  y: ['y', '<path d="m6.5 12.5 3.5 3.5 7.5-8"/>'],
  p: ['p', '<path d="M6 13.5c2-3 4-3 6 0s4 3 6 0"/>'],
  n: ['n', '<path d="M7 12h10"/>'],
}

// Klik na dlaždici otevře okno jen s tímto bodem (Esc / klik vedle zavře).
const open = ref(null)
const onKey = (e) => {
  if (open.value === null) return
  if (e.key === 'Escape') open.value = null
  if (e.key === 'ArrowRight') open.value = (open.value + 1) % c.value.why.length
  if (e.key === 'ArrowLeft') open.value = (open.value + c.value.why.length - 1) % c.value.why.length
}
watch(open, (v) => {
  document.documentElement.style.overflow = v === null ? '' : 'hidden'
  if (v === null) window.removeEventListener('keydown', onKey)
  else window.addEventListener('keydown', onKey)
})
onUnmounted(() => { window.removeEventListener('keydown', onKey); document.documentElement.style.overflow = '' })
</script>

<template>
  <section id="why" class="band">
    <div class="wrap">
      <div class="center">
        <span class="pill" v-reveal>{{ c.w_pill }}</span>
        <h2 v-reveal="1" v-html="head(c.w_title)" />
        
      </div>
      <div class="why why-compact">
        <button
          v-for="([, title], i) in c.why" :key="title" type="button" class="wc" :class="{ big: i < 2 }"
          v-reveal="i % 5 || undefined" @click="open = i"
        >
          <span class="n">0{{ i + 1 }}</span><h3 v-html="head(title)" /><span class="wc-plus" aria-hidden="true">+</span>
        </button>
      </div>

      <Teleport to="body">
        <Transition name="wm-fade">
          <div v-if="open !== null" class="wm-back" @click.self="open = null">
            <div class="wm-card" role="dialog" aria-modal="true" :aria-label="c.why[open][1]">
              <button type="button" class="wm-x" :aria-label="c.close || 'close'" @click="open = null">×</button>
              <span class="n">0{{ open + 1 }} / 0{{ c.why.length }}</span>
              <h3 v-html="head(c.why[open][1])" />
              <p v-html="fmt(c.why[open][2])" />
              <div class="vs"><small>{{ c.w_vs }}</small>{{ c.why[open][3] }}</div>
              <div class="wm-nav">
                <button type="button" @click="open = (open + c.why.length - 1) % c.why.length">←</button>
                <button type="button" @click="open = (open + 1) % c.why.length">→</button>
              </div>
            </div>
          </div>
        </Transition>
      </Teleport>
      <details class="cmpbox" v-reveal>
        <summary><span class="cmp-sum"><Icon name="scale" lite /><span><b v-html="fmt(c.w_cmp)" /><small>{{ c.w_cmp_hint }}</small></span></span></summary>
        <div class="cmp">
          <div class="cmp-row cmp-head">
            <div /><div>{{ c.w_c1 }}</div><div>{{ c.w_c2 }}</div>
            <div class="us-col"><span class="logo" style="color:#fff;font-size:16px">echo<span class="blobdot" /></span></div>
          </div>
          <div id="cmpRows">
            <div v-for="r in c.cmp" :key="r[0]" class="cmp-row">
              <div>{{ r[0] }}<small>{{ r[1] }}</small></div>
              <div :data-l="c.cl[0]"><span class="mk" :class="MK[r[2]][0]"><svg viewBox="0 0 24 24" v-html="MK[r[2]][1]" /></span></div>
              <div :data-l="c.cl[1]"><span class="mk" :class="MK[r[3]][0]"><svg viewBox="0 0 24 24" v-html="MK[r[3]][1]" /></span></div>
              <div class="us-col" :data-l="c.cl[2]"><span class="mk" :class="MK[r[4]][0]"><svg viewBox="0 0 24 24" v-html="MK[r[4]][1]" /></span></div>
            </div>
          </div>
          <div class="legend">
            <span v-for="(k, i) in ['y', 'p', 'n']" :key="k"><span class="mk" :class="k"><svg viewBox="0 0 24 24" v-html="MK[k][1]" /></span>{{ c.leg[i] }}</span>
          </div>
        </div>
      </details>
    </div>
  </section>
</template>
