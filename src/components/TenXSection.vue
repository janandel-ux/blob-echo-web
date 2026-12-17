<script setup>
// Pravidlo 10X: velké číslo se střídá 10X ↔ 100X (echo solo ↔ echo crew).
import { ref, onMounted, onUnmounted } from 'vue'
import { c, fmt, head } from '../composables/useCopy.js'

const big = ref(0)
let t
onMounted(() => { t = setInterval(() => { big.value = big.value ? 0 : 1 }, 2600) })
onUnmounted(() => clearInterval(t))
</script>

<template>
  <section id="tenx" class="dark tenx">
    <div class="wrap tenx-grid">
      <div class="tenx-num" aria-hidden="true">
        <Transition name="tx" mode="out-in">
          <span :key="big">{{ big ? c.tx_stats[2][0] : c.tx_stats[0][0] }}</span>
        </Transition>
      </div>
      <div>
        <span class="pill" v-reveal>{{ c.tx_pill }}</span>
        <h2 v-reveal="1" v-html="head(c.tx_title)" />
        <p class="lead" v-reveal="2" v-html="fmt(c.tx_lead)" />
        <div class="tenx-stats">
          <div v-for="([n, label, text], i) in c.tx_stats" :key="label" class="tx-stat" v-reveal="i || undefined">
            <b>{{ n }}</b><span>{{ label }}</span><p v-html="fmt(text)" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
