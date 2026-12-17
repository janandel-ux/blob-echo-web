<script setup>
// Úvodní karusel přes celou obrazovku (inspirace 1x.tech): 4 scény se samy střídají.
// Obrázky: src/assets/scenes/<key>.(webp|jpg|png) a volitelně <key>-mobile.* pro mobil.
// Dokud obrázek chybí, zobrazí se barevná plocha (viz docs/image-prompts.md).
import { ref, computed, onMounted, onUnmounted } from 'vue'
import Wordmark from './Wordmark.vue'
import { c, fmt, head } from '../composables/useCopy.js'
import { openDemo } from '../composables/useDemo.js'

const DURATION = 6500
// Kde v obrázku (16:9) leží notifikace: levý horní roh v % šířky a výšky obrázku.
// pin = místo pro ukazatel „echo poslouchá“ (nad zařízením echo na stole).
const POS = {
  office: { x: 69, y: 17 },
  meeting: { x: 40.6, y: 24, pin: [48.4, 61] }, // fotka porady je přiblížená, viz .sc-meeting .sc-media
  field: { x: 33, y: 9 },
  home: { x: 5, y: 12 },
}

const files = import.meta.glob('../assets/scenes/*.{webp,jpg,jpeg,png,avif}', { eager: true, import: 'default' })
function img(key, mobile = false) {
  const hit = Object.keys(files).find((p) => p.split('/').pop().replace(/\.[^.]+$/, '') === (mobile ? `${key}-mobile` : key))
  return hit ? files[hit] : null
}
const scenes = computed(() => c.value.sc.map((s, i) => ({ ...s, i, src: img(s.key), srcM: img(s.key, true) })))
const dev = import.meta.env.DEV

const active = ref(0)
const cur = computed(() => scenes.value[active.value])
const paused = ref(false)
const cycle = ref(0) // mění se při každé změně snímku → restart animace průběhu
const reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
let timer

function go(i) {
  const n = scenes.value.length
  active.value = (i + n) % n
  cycle.value++
  schedule()
}
const next = () => go(active.value + 1)
const prev = () => go(active.value - 1)
function schedule() {
  clearTimeout(timer)
  if (!paused.value && !reduced) timer = setTimeout(next, DURATION)
}
function setPaused(p) { paused.value = p; schedule() }

// swipe na mobilu
let x0 = null
const onTouchStart = (e) => { x0 = e.touches[0].clientX }
const onTouchEnd = (e) => {
  if (x0 === null) return
  const dx = e.changedTouches[0].clientX - x0
  if (Math.abs(dx) > 45) (dx < 0 ? next : prev)()
  x0 = null
}
const onKey = (e) => { if (e.key === 'ArrowRight') next(); if (e.key === 'ArrowLeft') prev() }
const onVis = () => setPaused(document.hidden)

onMounted(() => { schedule(); document.addEventListener('visibilitychange', onVis) })
onUnmounted(() => { clearTimeout(timer); document.removeEventListener('visibilitychange', onVis) })
</script>

<template>
  <section
    class="carousel" aria-roledescription="carousel" tabindex="0"
    @mouseenter="setPaused(true)" @mouseleave="setPaused(false)"
    @touchstart.passive="onTouchStart" @touchend="onTouchEnd" @keydown="onKey"
  >
    <article
      v-for="s in scenes" :key="s.key" class="scene" :class="['sc-' + s.key, { on: s.i === active }]"
      aria-roledescription="slide" :aria-hidden="s.i !== active"
    >
      <div class="sc-media">
      <picture v-if="s.src" class="sc-img">
        <source v-if="s.srcM" :srcset="s.srcM" media="(max-width: 700px)">
        <img :src="s.src" alt="" :loading="s.i === 0 ? 'eager' : 'lazy'" :fetchpriority="s.i === 0 ? 'high' : 'auto'">
      </picture>
      <div v-else class="sc-ph"><span class="ph-blob" /><span v-if="dev" class="ph-tag">{{ c.sc_render }} {{ s.i + 1 }} · {{ s.key }}</span></div>

      <!-- Vrstva ve stejném poměru jako obrázek (object-fit: cover), takže notifikace sedí
           na konkrétním místě fotky: na volné zdi, nad zařízením echo na stole apod. -->
      <div class="sc-anchor">
        <div class="sc-note" :style="{ '--x': POS[s.key].x + '%', '--y': POS[s.key].y + '%' }">
          <div class="ios-notif">
            <span class="ios-app"><span class="wm-dot" /></span>
            <div class="ios-body">
              <div class="ios-top"><b><Wordmark size="13px" /> · {{ s.who }}</b><span>{{ s.time }}</span></div>
              <p>{{ s.msg }}</p>
              <div v-if="s.ask" class="ios-acts"><span>{{ c.yes }}</span><span>{{ c.notnow }}</span></div>
            </div>
          </div>
          <div v-if="s.live" class="live live-m"><i /><i /><i /><i /><i /><span><Wordmark size="12px" light /> {{ s.live }}</span></div>
        </div>
        <div v-if="s.live && POS[s.key].pin" class="live sc-pin" :style="{ '--x': POS[s.key].pin[0] + '%', '--y': POS[s.key].pin[1] + '%' }">
          <i /><i /><i /><i /><i /><span><Wordmark size="12px" light /> {{ s.live }}</span>
        </div>
      </div>
      </div>
      <div class="sc-shade" />

    </article>

    <!-- hlavní claim stojí pevně, mění se jen čas, místo a popisek scény -->
    <div class="sc-hold wrap">
      <Transition name="capfade" mode="out-in">
        <div :key="'t' + active" class="sc-time"><span>{{ cur.time }}</span>{{ cur.place }}</div>
      </Transition>
      <h1 class="sc-title"><Wordmark /> <span v-html="fmt(c.hero_claim)" /> <span class="mute" v-html="head(c.hero_mute)" /></h1>
      <Transition name="capfade" mode="out-in">
        <p :key="'c' + active" class="sc-cap" v-html="fmt(cur.cap)" />
      </Transition>
    </div>

    <!-- stálé ovládání přes všechny snímky -->
    <div class="sc-ui wrap">
      <div class="sc-ctas">
        <a href="#" class="btn orange" @click="openDemo">{{ c.demo_arrow }}</a>
        <a href="#how" class="btn glass">{{ c.h_cta2 }}</a>
      </div>
      <div class="sc-nav">
        <div class="sc-prog">
          <button v-for="s in scenes" :key="s.key" :class="{ on: s.i === active, done: s.i < active }" :aria-label="s.time + ' ' + s.place" @click="go(s.i)">
            <span class="bar"><i :key="s.i === active ? cycle : -1" :style="{ animationDuration: DURATION + 'ms', animationPlayState: paused ? 'paused' : 'running' }" /></span>
            <small><b>{{ s.time }}</b> {{ s.place }}</small>
          </button>
        </div>
        <div class="sc-arrows">
          <button aria-label="prev" @click="prev">←</button>
          <button aria-label="next" @click="next">→</button>
        </div>
      </div>
    </div>
  </section>
</template>
