<script setup>
import Icon from './Icon.vue'
import { c, fmt, head } from '../composables/useCopy.js'
</script>

<template>
  <section id="us" style="padding-top:30px">
    <div class="wrap">
      <span class="pill" v-reveal>{{ c.u_pill }}</span>
      <h2 v-reveal="1" v-html="head(c.u_title)" />
      <p class="lead" v-reveal="2" v-html="fmt(c.u_lead)" />
      <div class="us">
        <div class="blobcard" v-reveal>
          <div class="orb" />
          <h3 v-html="head(c.u_card_t)" />
          <p v-html="fmt(c.u_card_p)" />
          <div class="stats">
            <div v-for="[num, label] in c.ustats" :key="label">
              <b>{{ num }}</b><span v-html="fmt(label)" />
              <template v-if="num === '[--]'"><br><span class="todo">{{ c.todo_num }}</span></template>
            </div>
          </div>
        </div>
        <div class="diffs">
          <div v-for="([icon, title, text], i) in c.diffs" :key="title" class="diff" v-reveal="i % 2 || undefined">
            <Icon :name="icon" /><b v-html="head(title)" /><p v-html="fmt(text)" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
