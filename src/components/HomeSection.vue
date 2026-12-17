<script setup>
// Data zůstávají u vás: čtyři varianty provozu (Commercial AI / Hybrid / Echo Cloud / Local).
// Diagram: tři bubliny YOUR PLACE · ECHO BRAIN · COMMERCIAL AI a animovaný tok dat mezi nimi.
// Bublina, kam data nejdou, zůstane na místě ztlumená. Pod tím: postavíme vám HW.
import { ref, computed, onMounted, onUnmounted } from 'vue'
import Icon from './Icon.vue'
import { c, head, fmt } from '../composables/useCopy.js'
import { openDemo } from '../composables/useDemo.js'
import { logo } from '../logos.js'

const MODES = ['commercial', 'hybrid', 'cloud', 'local']
const mode = ref('local')
const mi = computed(() => MODES.indexOf(mode.value))
const m = computed(() => c.value.hm_tabs[mi.value])

// co je v které bublině (indexy do c.hm_brain), které bubliny jsou ztlumené a kde teče tok
const CFG = {
  commercial: { brain: [0, 1, 2, 3], dimBrain: false, dimAi: false, l1: true, l2: true },
  hybrid: { brain: [0, 1, 2, 4], dimBrain: false, dimAi: false, l1: true, l2: true },
  cloud: { brain: [0, 1, 2, 5], dimBrain: false, dimAi: true, l1: true, l2: false, lock: true },
  local: { brain: [0, 1, 2, 3], dimBrain: true, dimAi: true, l1: false, l2: false, onsite: true, lock1: true, lock: true },
}
const cfg = computed(() => CFG[mode.value])
const PLACE_ICONS = ['users', 'bank', 'chat', 'mic', 'video']

let timer, touched = false
const pick = (k) => { touched = true; clearInterval(timer); mode.value = k }
onMounted(() => {
  timer = setInterval(() => { if (!touched) mode.value = MODES[(mi.value + 1) % MODES.length] }, 5600)
})
onUnmounted(() => clearInterval(timer))
</script>

<template>
  <section id="yours" class="band yours">
    <div class="wrap">
      <div class="center">
        <span class="pill" v-reveal><Icon name="lock" raw /> {{ c.hm_pill }}</span>
        <h2 v-reveal="1" v-html="head(c.hm_title)" />
        <p class="lead" v-reveal="2" v-html="fmt(c.hm_lead)" />
      </div>

      <div class="hm eb" v-reveal>
        <div class="hm-tabs eb-tabs" role="tablist">
          <button
            v-for="(k, i) in MODES" :key="k" role="tab" :aria-selected="mode === k" :class="{ on: mode === k }"
            @click="pick(k)"
          >
            <b>{{ c.hm_tabs[i][0] }}</b><small>{{ c.hm_tabs[i][1] }}</small>
          </button>
        </div>

        <div class="eb-body">
          <!-- diagram: YOUR PLACE · ECHO BRAIN · COMMERCIAL AI -->
          <div class="eb-map" :class="'m-' + mode" aria-hidden="true">
            <!-- YOUR PLACE -->
            <div class="eb-bub place" :class="{ fort: cfg.onsite }">
              <span class="eb-tag"><Icon :name="cfg.onsite ? 'shield' : 'key'" raw /> {{ c.hm_bub[0] }}</span>
              <ul>
                <li v-for="(t, i) in c.hm_place" :key="t"><Icon :name="PLACE_ICONS[i]" raw />{{ t }}</li>
              </ul>
              <Transition name="eb-pop">
                <div v-if="cfg.onsite" class="eb-nest">
                  <span class="eb-flow v"><i /><i /><i /></span>
                  <div class="eb-inner">
                    <b><Icon name="cpu" raw /> {{ c.hm_onsite }}</b>
                    <span>{{ c.hm_brain[5] }}</span>
                  </div>
                </div>
              </Transition>
            </div>

            <!-- tok 1 -->
            <div class="eb-link l1" :class="{ off: !cfg.l1 }">
              <span class="eb-flow"><i /><i /><i /></span>
              <span class="eb-flow back"><i /><i /><i /></span>
              <span v-if="cfg.lock1" class="eb-lock"><Icon name="lock" raw /></span>
            </div>

            <!-- ECHO BRAIN -->
            <div class="eb-bub brain" :class="{ dim: cfg.dimBrain }">
              <span class="eb-tag"><Icon name="cpu" raw /> {{ c.hm_bub[1] }}</span>
              <TransitionGroup tag="ul" name="eb-li">
                <li v-for="j in cfg.brain" :key="j" :class="{ model: j >= 4 }">{{ c.hm_brain[j] }}</li>
              </TransitionGroup>
              <small v-if="cfg.dimBrain" class="eb-none">{{ c.hm_nodata }}</small>
            </div>

            <!-- tok 2 -->
            <div class="eb-link l2" :class="{ off: !cfg.l2, lock: cfg.lock }">
              <span class="eb-flow"><i /><i /><i /></span>
              <span class="eb-flow back"><i /><i /><i /></span>
              <span v-if="cfg.lock" class="eb-lock"><Icon name="lock" raw /></span>
            </div>

            <!-- COMMERCIAL AI -->
            <div class="eb-bub ai" :class="{ dim: cfg.dimAi }">
              <span class="eb-tag"><Icon name="cloud" raw /> {{ c.hm_bub[2] }}</span>
              <ul class="eb-logos">
                <li v-for="t in c.hm_ai" :key="t" :class="{ lg: logo(t) }">
                  <template v-if="logo(t)"><img :src="logo(t).src" :alt="logo(t).alt"><span v-if="logo(t).label">{{ logo(t).label }}</span></template>
                  <template v-else>{{ t }}</template>
                </li>
              </ul>
              <small v-if="cfg.dimAi" class="eb-none">{{ c.hm_nodata }}</small>
            </div>
          </div>

          <!-- vysvětlení -->
          <Transition name="capfade" mode="out-in">
            <div :key="mode" class="eb-text">
              <h3 v-html="head(m[2])" />
              <p v-html="fmt(m[3])" />
            </div>
          </Transition>
        </div>
      </div>

      <!-- postavíme vám to -->
      <div id="start" class="hw">
        <div class="hw-head" v-reveal>
          <h3 v-html="head(c.hw_title)" />
          <p v-html="fmt(c.hw_lead)" />
        </div>
        <ol class="hw-steps">
          <li v-for="([ic, t, d], i) in c.hw_steps" :key="t" v-reveal="i || undefined">
            <span class="hw-n">{{ i + 1 }}</span><Icon :name="ic" lite />
            <b v-html="head(t)" /><p v-html="fmt(d)" />
          </li>
        </ol>
        <div class="hw-around" v-reveal>
          <small>{{ c.hw_around }}</small>
          <span v-for="[ic, t] in c.sup" :key="t"><Icon :name="ic" raw />{{ t }}</span>
        </div>
        <div class="hw-cta" v-reveal><button class="btn" @click="openDemo()">{{ c.hw_cta }} →</button></div>
      </div>
    </div>
  </section>
</template>
