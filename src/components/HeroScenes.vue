<script setup>
// Úvod ve stylu 1x.tech: scény přes celou obrazovku, které se při scrollu překrývají.
// Obrázky: src/assets/scenes/<key>.(webp|jpg|png) a volitelně <key>-mobile.* pro mobil.
// Dokud obrázek chybí, zobrazí se barevná plocha (viz docs/image-prompts.md).
import { computed } from 'vue'
import Wordmark from './Wordmark.vue'
import { c, fmt, head } from '../composables/useCopy.js'
import { openDemo } from '../composables/useDemo.js'

const files = import.meta.glob('../assets/scenes/*.{webp,jpg,jpeg,png,avif}', { eager: true, import: 'default' })
function img(key, mobile = false) {
  const hit = Object.keys(files).find((p) => {
    const name = p.split('/').pop().replace(/\.[^.]+$/, '')
    return name === (mobile ? `${key}-mobile` : key)
  })
  return hit ? files[hit] : null
}
const scenes = computed(() => c.value.sc.map((s, i) => ({ ...s, i, src: img(s.key), srcM: img(s.key, true) })))
const dev = import.meta.env.DEV
</script>

<template>
  <div class="scenes">
    <section v-for="s in scenes" :key="s.key" class="scene" :class="['sc-' + s.key, { 'has-img': s.src }]">
      <picture v-if="s.src" class="sc-img">
        <source v-if="s.srcM" :srcset="s.srcM" media="(max-width: 700px)">
        <img :src="s.src" alt="" :loading="s.i === 0 ? 'eager' : 'lazy'" :fetchpriority="s.i === 0 ? 'high' : 'auto'">
      </picture>
      <div v-else class="sc-ph"><span class="ph-blob" /><span v-if="dev" class="ph-tag">{{ c.sc_render }} {{ s.i + 1 }} · {{ s.key }}</span></div>
      <div class="sc-shade" />

      <!-- zpráva od echa, jako notifikace iOS -->
      <div class="sc-note" :class="'pos-' + s.key">
        <div class="ios-notif">
          <span class="ios-app"><span class="wm-dot" /></span>
          <div class="ios-body">
            <div class="ios-top"><b><Wordmark size="13px" /> · {{ s.who }}</b><span>{{ s.time }}</span></div>
            <p>{{ s.msg }}</p>
            <div v-if="s.ask" class="ios-acts"><span>{{ c.yes }}</span><span>{{ c.notnow }}</span></div>
          </div>
        </div>
        <div v-if="s.live" class="live"><i /><i /><i /><i /><i /><span><Wordmark size="12px" light /> {{ s.live }}</span></div>
      </div>

      <div class="sc-copy wrap">
        <div class="sc-time"><span>{{ s.time }}</span>{{ s.place }}</div>
        <h1 v-if="s.i === 0" class="sc-title"><Wordmark /> <span class="mute" v-html="head(s.sub)" /></h1>
        <h2 v-else class="sc-title"><span v-html="fmt(s.title)" /> <span class="mute" v-html="head(s.sub)" /></h2>
        <div v-if="s.i === 0" class="sc-ctas">
          <a href="#" class="btn orange" @click="openDemo">{{ c.demo_arrow }}</a>
          <a href="#how" class="btn glass">{{ c.h_cta2 }}</a>
        </div>
      </div>
      <div class="sc-dots"><i v-for="d in scenes" :key="d.key" :class="{ on: d.i === s.i }" /></div>
    </section>
  </div>
</template>
