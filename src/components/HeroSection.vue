<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { c, fmt, head } from '../composables/useCopy.js'
import { openDemo } from '../composables/useDemo.js'

// Tři bubliny se zprávami od echa se postupně střídají.
const slots = ref([0, 1, 2])
const hidden = ref(-1)
let next = 3, timer
onMounted(() => {
  timer = setInterval(() => {
    const i = next % 3
    hidden.value = i
    setTimeout(() => { slots.value[i] = next % c.value.msg.length; hidden.value = -1; next++ }, 500)
  }, 3000)
})
onUnmounted(() => clearInterval(timer))

const pos = ['top:10px;left:0', 'top:160px;right:0;animation-delay:-2s', 'bottom:10px;left:30px;animation-delay:-4s']
</script>

<template>
  <section class="hero">
    <div class="wrap">
      <div>
        <span class="pill" v-reveal><span class="blobdot" style="margin:0" />{{ c.h_pill }}</span>
        <h1 v-reveal="1" v-html="head(c.h_title)" />
        <p class="lead" v-reveal="2" v-html="fmt(c.h_lead)" />
        <div class="ctas" v-reveal="3">
          <a href="#" class="btn orange" @click="openDemo">{{ c.demo_arrow }}</a>
          <a href="#how" class="btn light">{{ c.h_cta2 }}</a>
        </div>
        <div class="proof" v-reveal="3"><span v-for="p in c.proof" :key="p">{{ p }}</span></div>
      </div>
      <div class="stage">
        <div class="ring" /><div class="ring" style="animation-delay:1.3s" /><div class="ring" style="animation-delay:2.6s" />
        <div class="blob" />
        <div v-for="(m, i) in slots" :key="i" class="bubble" :class="{ hide: hidden === i }" :style="pos[i]">
          <small><i />echo · {{ c.msg[m][0] }}</small>{{ c.msg[m][1] }}
          <div v-if="c.msg[m][2]" class="acts"><span class="y">{{ c.yes }}</span><span>{{ c.notnow }}</span></div>
        </div>
      </div>
    </div>
  </section>
</template>
