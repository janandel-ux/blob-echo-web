<script setup>
// Starosti projíždějí čarou „echo“ a pod ní se z nich stanou hotové úkoly (inspirace Sintra).
// Dvě stejné vrstvy jedou synchronně: horní ukazuje starosti, spodní hotovo, čára je dělí.
import Icon from './Icon.vue'
import Wordmark from './Wordmark.vue'
import { c, fmt, head } from '../composables/useCopy.js'
</script>

<template>
  <section class="band problem">
    <div class="wrap split">
      <div>
        <span class="pill" v-reveal>{{ c.p_pill }}</span>
        <h2 v-reveal="1" v-html="head(c.p_title)" />
        <p class="lead" v-reveal="2" v-html="fmt(c.p_lead)" />
      </div>
      <div class="scan" v-reveal aria-hidden="true">
        <div class="scan-layer worry">
          <div class="scan-track">
            <div v-for="(t, i) in [...c.scan, ...c.scan]" :key="'w' + i" class="scan-card">
              <span class="sc-circle" /><span class="sc-text">{{ t[0] }}</span>
            </div>
          </div>
        </div>
        <div class="scan-layer done">
          <div class="scan-track">
            <div v-for="(t, i) in [...c.scan, ...c.scan]" :key="'d' + i" class="scan-card ok">
              <span class="sc-check">✓</span><span class="sc-text" v-html="fmt(t[1])" /><Icon :name="t[2]" lite />
            </div>
          </div>
        </div>
        <div class="scan-line"><span class="scan-badge"><Wordmark /></span></div>
      </div>
    </div>
  </section>
</template>
