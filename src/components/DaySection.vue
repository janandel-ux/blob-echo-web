<script setup>
import { c, fmt, head } from '../composables/useCopy.js'
</script>

<template>
  <section id="day">
    <div class="wrap day-v">
      <div class="center">
        <span class="pill" v-reveal>{{ c.d_pill }}</span>
        <h2 v-reveal="1" v-html="head(c.d_title)" />
      </div>
      <ol class="vline">
        <li v-for="([time, label, , , kind], i) in c.tl" :key="time" :class="kind" v-reveal="(i % 3) || undefined">
          <time>{{ time }}</time><span class="vdot" />
          <span class="vtxt"><b>{{ label }}</b><span>{{ c.tl_s[i] }}</span></span>
        </li>
      </ol>
    </div>
  </section>
</template>
