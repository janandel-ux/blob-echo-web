<script setup>
import Logo from './Logo.vue'
import Wordmark from './Wordmark.vue'
import { c, fmt, head } from '../composables/useCopy.js'
import { openDemo } from '../composables/useDemo.js'
import { reopenConsent } from '../composables/useConsent.js'
</script>

<template>
  <div class="wrap">
    <div class="home" v-reveal>
      <div><b v-html="fmt(c.ho_k)" /><p v-html="fmt(c.ho_p)" /></div>
      <a href="#" class="btn light" @click="openDemo">{{ c.ho_btn }}</a>
    </div>
  </div>
  <section id="contact" class="cta">
    <span class="cta-wm" aria-hidden="true"><Wordmark /></span>
    <div class="wrap">
      <div class="blob" v-reveal />
      <h2 v-reveal="1" v-html="head(c.cta_title)" />
      <p class="lead" style="margin:14px auto 26px" v-reveal="2" v-html="fmt(c.cta_lead)" />
      <a href="#" class="btn orange" v-reveal="3" @click="openDemo">{{ c.demo_arrow }}</a>
    </div>
  </section>
  <footer>
    <div class="wrap"><Wordmark size="34px" /><span class="foot-r"><a href="#" @click="reopenConsent">{{ c.ck_footer }}</a><span>{{ c.foot }}</span></span></div>
  </footer>
</template>
