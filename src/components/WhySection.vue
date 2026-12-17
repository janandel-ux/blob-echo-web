<script setup>
import Icon from './Icon.vue'
import { c, fmt, head } from '../composables/useCopy.js'

// Značky v tabulce jako SVG, aby byly přesně uprostřed výplně.
const MK = {
  y: ['y', '<path d="m6.5 12.5 3.5 3.5 7.5-8"/>'],
  p: ['p', '<path d="M6 13.5c2-3 4-3 6 0s4 3 6 0"/>'],
  n: ['n', '<path d="M7 12h10"/>'],
}
</script>

<template>
  <section id="why" class="band">
    <div class="wrap">
      <div class="center">
        <span class="pill" v-reveal>{{ c.w_pill }}</span>
        <h2 v-reveal="1" v-html="head(c.w_title)" />
        <p class="lead" v-reveal="2" v-html="fmt(c.w_lead)" />
      </div>
      <div class="why">
        <div v-for="([size, title, text, vs], i) in c.why" :key="title" class="wc" :class="size" v-reveal="i % 3 || undefined">
          <span class="n">0{{ i + 1 }}</span>
          <h3 v-html="head(title)" />
          <p v-html="fmt(text)" />
          <div class="vs">{{ vs }}</div>
        </div>
      </div>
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
      <p class="small center" style="margin-top:10px">{{ c.w_note }}</p>
    </div>
  </section>
</template>
