<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import Icon from './Icon.vue'
import { c, fmt, head } from '../composables/useCopy.js'
import { onceVisible } from '../directives/reveal.js'

// Chat "recepční": otázka → psaní → odpověď, drží posledních 5 bublin.
const qa = ref(null)
const lines = ref([])
let qi = 0, uid = 0, timer
const push = (l) => { lines.value.push({ ...l, id: uid++ }); while (lines.value.length > 5) lines.value.shift() }
function step() {
  const [q, a] = c.value.qa[qi++ % c.value.qa.length]
  push({ kind: 'q', text: q })
  setTimeout(() => push({ kind: 'typing' }), 500)
  setTimeout(() => {
    lines.value = lines.value.filter((l) => l.kind !== 'typing')
    push({ kind: 'a', text: a })
  }, 1600)
}
onMounted(() => onceVisible(qa.value, () => { step(); timer = setInterval(step, 3600) }, 0.3))
onUnmounted(() => clearInterval(timer))
</script>

<template>
  <section id="setup">
    <div class="wrap">
      <div class="center">
        <span class="pill" v-reveal>{{ c.s_pill }}</span>
        <h2 v-reveal="1" v-html="head(c.s_title)" />
        <p class="lead" v-reveal="2" v-html="fmt(c.s_lead)" />
      </div>
      <div class="modes">
        <div class="mode solo" v-reveal>
          <div class="kicker">{{ c.s_solo_k }}</div>
          <h3 v-html="head(c.s_solo_t)" />
          <p v-html="fmt(c.s_solo_p)" />
          <div ref="qa" class="qa">
            <div v-for="l in lines" :key="l.id" :class="l.kind">
              <template v-if="l.kind === 'typing'"><b /><b /><b /></template>
              <template v-else-if="l.kind === 'a'"><i /><span>{{ l.text }}</span></template>
              <template v-else>{{ l.text }}</template>
            </div>
          </div>
        </div>
        <div class="mode team on-dark" v-reveal="1">
          <div class="kicker">{{ c.s_team_k }}</div>
          <h3 v-html="head(c.s_team_t)" />
          <p v-html="fmt(c.s_team_p)" />
          <div class="crew">
            <div v-for="[icon, name, what] in c.crew" :key="name"><Icon :name="icon" lite /><span><b>{{ name }}</b><span>{{ what }}</span></span></div>
          </div>
          <div class="own">
            <b v-html="head(c.s_own_t)" />
            <p v-html="fmt(c.s_own_p)" />
            <div class="skills"><span v-for="k in c.s_skills" :key="k" :class="{ add: k.startsWith('+') }">{{ k }}</span></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
