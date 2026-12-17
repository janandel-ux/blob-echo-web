<script setup>
import { c, fmt, head } from '../composables/useCopy.js'
</script>

<template>
  <section id="start">
    <div class="wrap">
      <div class="center">
        <span class="pill" v-reveal>{{ c.st_pill }}</span>
        <h2 v-reveal="1" v-html="head(c.st_title)" />
        <p class="lead" v-reveal="2" v-html="fmt(c.st_lead)" />
      </div>
      <div class="steps">
        <div v-for="([num, title, text], i) in c.steps" :key="num" class="step" :class="{ first: i === 0 }" v-reveal="Math.min(i, 3) || undefined">
          <span class="num">{{ num }}</span><h3 v-html="head(title)" /><p v-html="fmt(text)" />
        </div>
      </div>
    </div>
  </section>
</template>
