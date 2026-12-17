<script setup>
import Icon from './Icon.vue'
import { c, fmt, head } from '../composables/useCopy.js'
</script>

<template>
  <section id="partner" class="dark">
    <div class="wrap" style="position:relative">
      <span class="pill" v-reveal>{{ c.pa_pill }}</span>
      <h2 v-reveal="1" v-html="head(c.pa_title)" />
      <p class="lead" v-reveal="2" v-html="fmt(c.pa_lead)" />
      <div class="partner">
        <div class="runs">
          <div v-for="[icon, title, text, hi] in c.runs" :key="title" class="run" :class="hi" v-reveal>
            <Icon :name="icon" lite /><div><h3 v-html="head(title)" /><p v-html="fmt(text)" /></div>
          </div>
        </div>
        <div class="sup">
          <div v-for="([icon, title, text], i) in c.sup" :key="title" v-reveal="i % 2 || undefined">
            <Icon :name="icon" lite /><div><b>{{ title }}</b><p v-html="fmt(text)" /></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
