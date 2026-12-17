<script setup>
import { c, fmt, head } from '../composables/useCopy.js'
import { openDemo } from '../composables/useDemo.js'
</script>

<template>
  <section id="faq" style="padding-top:30px">
    <div class="wrap faqwrap">
      <div class="faqhead">
        <span class="pill" v-reveal>{{ c.q_pill }}</span>
        <h2 v-reveal="1" v-html="head(c.q_title)" />
        <p class="lead" v-reveal="2" v-html="fmt(c.q_lead)" />
        <a href="#" class="btn dark" v-reveal="3" @click="openDemo">{{ c.q_btn }}</a>
      </div>
      <div class="faq">
        <details v-for="([q, a], i) in c.faq" :key="q" :open="i === 0">
          <summary><span v-html="fmt(q)" /></summary>
          <p v-html="fmt(a)" />
        </details>
      </div>
    </div>
  </section>
</template>
