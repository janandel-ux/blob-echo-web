<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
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
      <div class="flow-min" v-reveal>
        <div class="fm-top"><p class="fm-five">{{ c.f_five }}</p><span class="fm-more">{{ c.f_more }}</span></div>
        <div class="fm-tabs" role="tablist">
          <button v-for="(k, i) in c.cats" :key="k.k" role="tab" :aria-selected="i === ci" :class="{ on: i === ci }" @click="pick(i)">
            <small>0{{ i + 1 }}</small>{{ k.k }}
          </button>
        </div>

        <div class="fm-panel" :class="{ first: ci === 0 }">
        <Transition name="capfade" mode="out-in">
          <div :key="ci" class="fm-title"><h3 v-html="head(cat.t)" /><p v-html="fmt(cat.d)" /></div>
        </Transition>

        <ol class="fm-path">
          <li class="fm-line" aria-hidden="true"><i :style="{ width: (fi / (cat.steps.length - 1)) * 100 + '%' }" /></li>
          <li v-for="(s, i) in cat.steps" :key="cat.k + i" class="fm-step"
              :class="{ past: i < fi, now: i === fi, you: s[3] }" @mouseenter="hover(i)">
            <span class="fm-dot" />
            <b v-html="head(s[1])" />
            <span class="fm-txt" v-html="fmt(s[2])" />
            <span v-if="s[3]" class="fm-you">{{ c.f_tag }}</span>
          </li>
        </ol>

        <div class="fm-foot">
          <span v-html="current[3] ? c.f_pause : c.f_go" />
          <span v-html="c.f_foot" />
        </div>
        </div>
      </div>
    </div>
  </section>
</template>
