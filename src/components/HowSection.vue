<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import Icon from './Icon.vue'
import { c, fmt, head } from '../composables/useCopy.js'

// Proces v 6 krocích; kroky se samy proklikávají, krok s "1" čeká na člověka.
const ci = ref(0)
const fi = ref(0)
const cat = computed(() => c.value.cats[ci.value])
const current = computed(() => cat.value.steps[fi.value])
let timer
function schedule(stay) {
  clearTimeout(timer)
  const wait = stay ? 3400 : current.value[3] ? 3000 : 1700
  timer = setTimeout(() => { fi.value = (fi.value + 1) % cat.value.steps.length; schedule() }, wait)
}
function pick(i) { ci.value = i; fi.value = 0; schedule(true) }
function hover(i) { fi.value = i; schedule(true) }
onMounted(() => schedule(true))
onUnmounted(() => clearTimeout(timer))
</script>

<template>
  <section id="how" style="padding-top:40px">
    <div class="wrap">
      <div class="center">
        <span class="pill" v-reveal>{{ c.f_pill }}</span>
        <h2 v-reveal="1" v-html="head(c.f_title)" />
        <p class="lead" v-reveal="2" v-html="fmt(c.f_lead)" />
      </div>
      <div class="flowbox" v-reveal>
        <div class="cats">
          <button v-for="(k, i) in c.cats" :key="k.k" :class="{ on: i === ci }" @click="pick(i)">
            <Icon :name="k.i" /><span>{{ k.k }}<small>{{ k.s }}</small></span>
          </button>
        </div>
        <div class="flowtitle"><h3 v-html="head(cat.t)" /><p v-html="fmt(cat.d)" /></div>
        <div class="path">
          <div class="line"><i :style="{ width: (fi / (cat.steps.length - 1)) * 100 + '%' }" /></div>
          <div v-for="(s, i) in cat.steps" :key="cat.k + i" class="node"
               :class="{ past: i < fi, now: i === fi, you: i === fi && s[3] }" @mouseenter="hover(i)">
            <Icon :name="s[0]" />
            <h4 v-html="head(s[1])" />
            <p v-html="fmt(s[2])" />
            <span v-if="s[3]" class="ytag">{{ c.f_tag }}</span>
          </div>
        </div>
        <div class="flowfoot">
          <span v-html="current[3] ? c.f_pause : c.f_go" />
          <span v-html="c.f_foot" />
        </div>
      </div>
    </div>
  </section>
</template>
