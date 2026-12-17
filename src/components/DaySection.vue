<script setup>
import Icon from './Icon.vue'
import Wordmark from './Wordmark.vue'
import { c, fmt, head } from '../composables/useCopy.js'
</script>

<template>
  <section id="day">
    <div class="wrap day">
      <div class="daystick">
        <span class="pill" v-reveal>{{ c.d_pill }}</span>
        <h2 v-reveal="1" v-html="head(c.d_title)" />
        <p class="lead" v-reveal="2" v-html="fmt(c.d_lead)" />
        <ul class="feat">
          <li v-for="([icon, title, text], i) in c.dfeat" :key="title" v-reveal="Math.min(i, 3) || undefined">
            <Icon :name="icon" lite /><span><b v-html="fmt(title)" /><span v-html="fmt(text)" /></span>
          </li>
        </ul>
      </div>
      <div class="timeline">
        <div v-for="[time, label, text, ask, kind] in c.tl" :key="time" class="tl" :class="kind" v-reveal>
          <time>{{ time }}</time><span class="dot" />
          <div class="card">
            <small><Wordmark size="11.5px" :light="kind === 'night'" /> · {{ label }}</small>
            <p v-html="fmt(text)" />
            <div v-if="ask" class="acts"><span class="y">{{ c.yes }}</span><span>{{ c.notnow }}</span></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
