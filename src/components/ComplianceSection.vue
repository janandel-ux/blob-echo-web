<script setup>
import Icon from './Icon.vue'
import { c, fmt, head } from '../composables/useCopy.js'
</script>

<template>
  <section id="compliance" class="band">
    <div class="wrap">
      <div class="center">
        <span class="pill" v-reveal>{{ c.c_pill }}</span>
        <h2 v-reveal="1" v-html="head(c.c_title)" />
        <p class="lead" v-reveal="2" v-html="fmt(c.c_lead)" />
      </div>
      <div class="seals">
        <div v-for="([seal, badge, title, text], i) in c.seals" :key="seal" class="seal-card" v-reveal="Math.min(i % 4, 3) || undefined">
          <div class="seal"><b>{{ seal }}</b><small>{{ badge }}</small></div>
          <h4>{{ title }}</h4><p>{{ text }}</p>
        </div>
      </div>
      <div class="trustrow" v-reveal>
        <span v-for="[icon, text] in c.trust" :key="text"><Icon :name="icon" raw />{{ text }}</span>
      </div>
      <div class="integr" v-reveal>
        <h4>{{ c.c_int }}</h4>
        <div class="logos"><span v-for="l in c.logos" :key="l">{{ l }}</span><span class="more">{{ c.logos_more }}</span></div>
        <span class="todo">{{ c.todo_list }}</span>
      </div>
    </div>
  </section>
</template>
