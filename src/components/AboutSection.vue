<script setup>
// „Nejsme AI startup“: minimalistický tmavý pruh. Nadpis, jedna věta, čtyři body jako text.
import { c, fmt, head } from '../composables/useCopy.js'
</script>

<template>
  <section id="us" class="dark us-min">
    <div class="wrap">
      <p class="us-since" v-reveal>{{ c.u_since }}</p>
      <h2 v-reveal v-html="head(c.u_title)" />
      <p class="us-lead" v-reveal="1" v-html="fmt(c.u_short)" />
      <ul class="us-pts">
        <li v-for="([t, d], i) in c.u_pts" :key="t" v-reveal="(i % 4) || undefined">
          <b>{{ t }}</b><span v-html="fmt(d)" />
        </li>
      </ul>
    </div>
  </section>
</template>
