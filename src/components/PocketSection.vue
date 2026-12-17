<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import PhotoPhone from './PhotoPhone.vue'
import p1 from '../assets/phones/phone-1.webp'
import p2 from '../assets/phones/phone-2.webp'
import p3 from '../assets/phones/phone-3.webp'

// Poloha zelené obrazovky ve fotkách (změřeno z pixelů, +2 px přesah přes okraj zelené).
const S1 = { l: 36.5, t: 20.3, w: 34.0, h: 59.1, rx: 10.7, ry: 4.9 }
const S2 = { l: 33.0, t: 16.5, w: 33.9, h: 59.1, rx: 10.6, ry: 4.8 }
const S3 = { l: 28.1, t: 24.8, w: 29.8, h: 51.0, rx: 10.0, ry: 4.6 }
import Wordmark from './Wordmark.vue'
import { c, fmt, head } from '../composables/useCopy.js'
import { onceVisible } from '../directives/reveal.js'

// Druhý telefon: po chvíli se faktura "schválí", pak se vše vrátí.
const root = ref(null)
const approved = ref(false)
let timer
onMounted(() => onceVisible(root.value, () => {
  const loop = () => { approved.value = !approved.value }
  timer = setInterval(loop, 2600)
}, 0.3))
onUnmounted(() => clearInterval(timer))
</script>

<template>
  <section id="pocket" ref="root" class="band pocket">
    <div class="wrap">
      <div class="center">
        <span class="pill" v-reveal>{{ c.po_pill }}</span>
        <h2 v-reveal="1" v-html="head(c.po_title)" />
        <p class="lead" v-reveal="2" v-html="fmt(c.po_lead)" />
      </div>

      <div class="phones">
        <!-- 1 · zamykací obrazovka s notifikacemi -->
        <figure v-reveal>
          <PhotoPhone :src="p1" :screen="S1" dark :time="c.po_time">
            <div class="lock">
              <div class="lock-date">{{ c.po_date }}</div>
              <div class="lock-time">{{ c.po_time }}</div>
              <div v-for="([who, text, when], i) in c.po_n" :key="who" class="notif" :style="{ animationDelay: 0.4 + i * 0.5 + 's' }">
                <span class="app-ico"><span class="wm-dot" /></span>
                <div><b><Wordmark size="12px" light /> · {{ who }}</b><p>{{ text }}</p></div>
                <small>{{ when }}</small>
              </div>
            </div>
          </PhotoPhone>
          <figcaption><span>1</span>{{ c.po_cap[0] }}</figcaption>
        </figure>

        <!-- 2 · schválení faktury -->
        <figure v-reveal="1" class="mid">
          <PhotoPhone :src="p2" :screen="S2" :time="c.po_time">
            <div class="app-head"><Wordmark size="20px" /><span>{{ c.po_ap_t }}</span></div>
            <div class="inv">
              <small>{{ c.po_ap_sup }}</small>
              <b>{{ c.po_ap_inv }}</b>
              <div class="amt">{{ c.po_ap_amt }}</div>
              <div class="warn">! {{ c.po_ap_warn }}</div>
              <div v-for="[k, v] in c.po_ap_rows" :key="k" class="row"><span>{{ k }}</span><span>{{ v }}</span></div>
            </div>
            <Transition name="swap" mode="out-in">
              <div v-if="!approved" key="ask" class="ap-btns"><span class="y">{{ c.po_ap_ok }}</span><span>{{ c.po_ap_no }}</span></div>
              <div v-else key="done" class="ap-done">✓ {{ c.po_ap_done }}</div>
            </Transition>
          </PhotoPhone>
          <figcaption><span>2</span>{{ c.po_cap[1] }}</figcaption>
        </figure>

        <!-- 3 · měsíční účtenka -->
        <figure v-reveal="2">
          <PhotoPhone :src="p3" :screen="S3" :time="c.po_time">
            <div class="app-head"><Wordmark size="20px" /><span>{{ c.po_rc_t }}</span></div>
            <div class="receipt">
              <div v-for="[k, v] in c.po_rc_rows" :key="k" class="rc-row"><span>{{ k }}</span><b>{{ v }}</b></div>
              <div class="rc-paid">✓ <span v-html="fmt(c.po_rc_paid)" /></div>
            </div>
          </PhotoPhone>
          <figcaption><span>3</span>{{ c.po_cap[2] }}</figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>
