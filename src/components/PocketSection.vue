<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import PhotoPhone from './PhotoPhone.vue'
import p1 from '../assets/phones/phone-1.webp'
import p2 from '../assets/phones/phone-2.webp'
import p3 from '../assets/phones/phone-3.webp'

// Rohy zelené obrazovky ve fotkách (px, změřeno z pixelů: proložení hran přímkami).
const Q1 = [[586, 408], [1116.4, 408], [1128.1, 1586], [586, 1586]]
const Q2 = [[529, 331], [1063.2, 331], [1068.9, 1509.1], [532.7, 1509.1]]
const Q3 = [[452, 497], [905.2, 497], [925.8, 1515], [452, 1515]]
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
          <PhotoPhone :src="p1" :quad="Q1" dark :time="c.po_time">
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
          <PhotoPhone :src="p2" :quad="Q2" :time="c.po_time">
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
          <PhotoPhone :src="p3" :quad="Q3" :radius="0.1" :time="c.po_time">
            <div class="app-head"><Wordmark size="20px" /><span>{{ c.po_rc_t }}</span></div>
            <div class="receipt">
              <small class="rc-note">{{ c.po_rc_note }}</small>
              <div v-for="[k, v] in c.po_rc_rows" :key="k" class="rc-row"><span>{{ k }}</span><b>{{ v }}</b></div>
              <div class="rc-bars"><i v-for="(v, i) in [38, 55, 71, 90]" :key="i" :style="{ height: v + '%' }" /></div>
              <div class="rc-paid">✓ <span v-html="fmt(c.po_rc_paid)" /></div>
            </div>
          </PhotoPhone>
          <figcaption><span>3</span>{{ c.po_cap[2] }}</figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>
