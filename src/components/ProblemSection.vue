<script setup>
import { ref, onMounted } from 'vue'
import { c, fmt, head } from '../composables/useCopy.js'
import { onceVisible } from '../directives/reveal.js'

// Úkoly se postupně odškrtnou, jeden zůstane oranžový ("potřebuje vás").
const stack = ref(null)
const doneCount = ref(0)
onMounted(() => onceVisible(stack.value, () => {
  c.value.tasks.forEach((_, i) => setTimeout(() => (doneCount.value = i + 1), 400 + i * 550))
}))
</script>

<template>
  <section class="band">
    <div class="wrap split">
      <div>
        <span class="pill" v-reveal>{{ c.p_pill }}</span>
        <h2 v-reveal="1" v-html="head(c.p_title)" />
        <p class="lead" v-reveal="2" v-html="fmt(c.p_lead)" />
      </div>
      <div ref="stack" class="stack">
        <div v-for="([text, kind], i) in c.tasks" :key="text" class="task" :class="i < doneCount ? (kind === 'n' ? 'needs' : 'done') : ''">
          <span class="tick">{{ kind === 'n' ? '!' : '✓' }}</span><span>{{ text }}</span>
          <span class="who" v-html="fmt(kind === 'n' ? c.t_needs : c.t_done)" />
        </div>
      </div>
    </div>
  </section>
</template>
