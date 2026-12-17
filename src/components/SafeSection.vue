<script setup>
import Icon from './Icon.vue'
import { c, fmt, head } from '../composables/useCopy.js'
</script>

<template>
  <section id="safe" class="dark">
    <span class="dark-wm" aria-hidden="true">echo<span class="wm-dot" /></span>
    <div class="wrap" style="position:relative">
      <span class="pill" v-reveal>{{ c.sf_pill }}</span>
      <h2 v-reveal="1" v-html="head(c.sf_title)" />
      <p class="lead" v-reveal="2" v-html="fmt(c.sf_lead)" />
      <div class="cards3">
        <div class="gc" v-reveal>
          <Icon name="key" lite /><h3 v-html="head(c.sf1_t)" /><p v-html="fmt(c.sf1_p)" />
          <div class="demo"><div v-for="[what, rule, cls] in c.limits" :key="what" class="lim">{{ what }}<em :class="cls">{{ rule }}</em></div></div>
        </div>
        <div class="gc" v-reveal="1">
          <Icon name="bell" lite /><h3 v-html="head(c.sf2_t)" /><p v-html="fmt(c.sf2_p)" />
          <div class="demo">
            <b class="small" v-html="fmt(c.sf2_when)" />
            <div>{{ c.sf2_msg }}</div>
            <div style="display:flex;gap:6px;margin-top:8px">
              <span class="bb" style="background:var(--ink);color:#fff;flex:1">{{ c.approve }}</span>
              <span class="bb" style="background:var(--cream);flex:1">{{ c.sendback }}</span>
            </div>
          </div>
        </div>
        <div class="gc" v-reveal="2">
          <Icon name="book" lite /><h3 v-html="head(c.sf3_t)" /><p v-html="fmt(c.sf3_p)" />
          <div class="demo log"><div v-for="[time, what] in c.log" :key="what"><span>{{ time }}</span>{{ what }}</div></div>
        </div>
      </div>
    </div>
  </section>
</template>
