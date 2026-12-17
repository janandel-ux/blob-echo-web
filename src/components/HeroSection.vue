<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import PhoneMock from './PhoneMock.vue'
import Wordmark from './Wordmark.vue'
import { c, fmt, head } from '../composables/useCopy.js'
import { openDemo } from '../composables/useDemo.js'

// V telefonu přibývají zprávy od echa; nahoře vždy ta nejnovější.
const feed = ref([])
let n = 0, uid = 0, timer
function push() {
  const m = c.value.msg[n++ % c.value.msg.length]
  feed.value.unshift({ id: uid++, m })
  if (feed.value.length > 4) feed.value.pop()
}
onMounted(() => { push(); push(); push(); timer = setInterval(push, 3200) })
onUnmounted(() => clearInterval(timer))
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
        <div class="blob hero-blob" />
        <PhoneMock class="hero-phone" time="9:41">
          <div class="app-head"><Wordmark size="20px" /><span>{{ c.h_phone_head }}</span></div>
          <TransitionGroup name="feed" tag="div" class="feed">
            <div v-for="f in feed" :key="f.id" class="msg">
              <small><Wordmark size="11px" /> · {{ f.m[0] }}</small>
              <p>{{ f.m[1] }}</p>
              <div v-if="f.m[2]" class="acts"><span class="y">{{ c.yes }}</span><span>{{ c.notnow }}</span></div>
            </div>
          </TransitionGroup>
        </PhoneMock>
        <div class="float-ok"><span class="ok-dot">✓</span><span>{{ c.done[0] }}</span></div>
      </div>
    </div>
  </section>
</template>
