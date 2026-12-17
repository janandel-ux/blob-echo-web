<script setup>
// Úvodní karusel přes celou obrazovku (inspirace 1x.tech): 4 scény se samy střídají.
// Obrázky: src/assets/scenes/<key>.(webp|jpg|png) a volitelně <key>-mobile.* pro mobil.
// Dokud obrázek chybí, zobrazí se barevná plocha (viz docs/image-prompts.md).
import { ref, computed, onMounted, onUnmounted } from 'vue'
import Wordmark from './Wordmark.vue'
import { c, fmt, head } from '../composables/useCopy.js'
import { openDemo } from '../composables/useDemo.js'

const DURATION = 14000
// Kde v obrázku (16:9) leží notifikace: levý horní roh v % šířky a výšky obrázku.
// pin = místo pro ukazatel „echo poslouchá“ (nad zařízením echo na stole).
const POS = {
  office: { x: 71, y: 24 }, // vpravo od telefonu v ruce
  meeting: { x: 40.6, y: 24, pin: [48.4, 61] }, // panel porady mezi hlavami, „echo listening“ nad zařízením na stole
  field: { x: 41.5, y: 24 }, // vlevo od telefonu u dodávky
  home: { x: 72, y: 17 }, // nad tabletem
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

// Notifikace u zařízení: postupně přibývají (max. 3 naráz), nejnovější nahoře.
const stack = ref([])
let fi = 0, uid = 0, feedTimer
let startT
// Zprávy naskakují jedna po druhé; po poslední se zastaví a zůstanou, jak jsou.
function feedStart() {
  clearInterval(feedTimer); clearTimeout(startT); stack.value = []; fi = 0
  const sc = scenes.value[active.value]
  // porada: věta ze schůzky, za chvíli pod ní akce echa (max. 2 výměny naráz)
  if (sc.talk && sc.talk.length) {
    const list = sc.talk.slice(0, 4)
    const say = () => {
      if (fi >= list.length) { clearInterval(feedTimer); return }
      const it = { id: uid++, m: list[fi++], done: false }
      stack.value.unshift(it)
      if (stack.value.length > 2) stack.value.pop()
      setTimeout(() => { const x = stack.value.find((y) => y.id === it.id); if (x) x.done = true }, 1500)
    }
    startT = setTimeout(() => { say(); feedTimer = setInterval(say, 3400) }, 700)
    return
  }
  const feed = sc.feed || []
  if (!feed.length) return
  const push = () => {
    if (fi >= feed.length) { clearInterval(feedTimer); return }
    stack.value.unshift({ id: uid++, m: feed[fi++] })
    if (stack.value.length > 3) stack.value.pop()
  }
  startT = setTimeout(() => { push(); feedTimer = setInterval(push, 2700) }, 900)
}

function go(i) {
  const n = scenes.value.length
  active.value = (i + n) % n
  cycle.value++
  feedStart()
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

onMounted(() => { feedStart(); schedule(); document.addEventListener('visibilitychange', onVis) })
onUnmounted(() => { clearTimeout(timer); clearInterval(feedTimer); clearTimeout(startT); document.removeEventListener('visibilitychange', onVis) })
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
        <TransitionGroup
          v-if="s.feed && s.feed.length" tag="div" name="nstack" class="sc-note sc-stack"
          :style="{ '--x': POS[s.key].x + '%', '--y': POS[s.key].y + '%' }"
        >
          <div v-for="n in (s.i === active ? stack : [])" :key="n.id" class="ios-notif">
            <span class="ios-app"><span class="wm-dot" /></span>
            <div class="ios-body">
              <div class="ios-top"><b><Wordmark size="13px" /> · {{ n.m[0] }}</b><span>{{ c.now }}</span></div>
              <p>{{ n.m[1] }}</p>
              <div v-if="n.m[2]" class="ios-acts"><span>{{ c.yes }}</span><span>{{ c.notnow }}</span></div>
            </div>
          </div>
        </TransitionGroup>
        <div
          v-if="s.talk && s.talk.length" class="sc-note sc-talk"
          :style="{ '--x': POS[s.key].x + '%', '--y': POS[s.key].y + '%' }"
        >
          <div class="talk-head live"><i /><i /><i /><i /><i /><span><Wordmark size="12px" light /> {{ s.live }}</span></div>
          <TransitionGroup tag="div" name="nstack" class="talk-list">
            <div v-for="t in (s.i === active ? stack : [])" :key="t.id" class="talk-x">
              <p class="said"><b>{{ t.m[0] }}</b>{{ c.q_open }}{{ t.m[1] }}{{ c.q_close }}</p>
              <Transition name="nstack">
                <div v-if="t.done" class="did"><span class="sc-check">✓</span><span><b>{{ t.m[2] }}</b>{{ t.m[3] }}</span></div>
              </Transition>
            </div>
          </TransitionGroup>
        </div>
        <div v-if="s.live && POS[s.key].pin" class="live sc-pin" :style="{ '--x': POS[s.key].pin[0] + '%', '--y': POS[s.key].pin[1] + '%' }">
          <i /><i /><i /><i /><i /><span><Wordmark size="12px" light /> {{ s.live }}</span>
        </div>
      </div>
      </div>
      <div class="sc-shade" />

    </article>

    
    <div class="sc-hold wrap">
      <Transition name="capfade" mode="out-in">
        <div :key="'h' + active">
          <div class="sc-time"><span>{{ cur.time }}</span>{{ cur.place }}</div>
          <component :is="active === 0 ? 'h1' : 'h2'" class="sc-title"><span v-html="fmt(cur.title)" /> <span class="mute" v-html="head(cur.mute)" /></component>
          <p class="sc-cap" v-html="fmt(cur.cap)" />
        </div>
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
