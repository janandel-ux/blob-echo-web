<script setup>
import { ref } from 'vue'
import Logo from './Logo.vue'
import { c, locale, setLocale } from '../composables/useCopy.js'
import { openDemo } from '../composables/useDemo.js'

const links = [['#setup', 'n_setup'], ['#how', 'n_how'], ['#start', 'n_start'], ['#safe', 'n_safe'], ['#us', 'n_us']]
const other = () => (locale.value === 'cs' ? 'en' : 'cs')
const open = ref(false)

// Odkazy posouvají spolehlivě i v Safari a s ohledem na pevné menu (scroll-margin u sekcí).
function go(e, href) {
  const el = document.querySelector(href)
  open.value = false
  if (!el) return
  e.preventDefault()
  el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
  history.replaceState(null, '', location.pathname + location.search + href)
}
</script>

<template>
  <nav :class="{ open }">
    <Logo :sub="c.by" />
    <ul>
      <li v-for="[href, key] in links" :key="href"><a :href="href" @click="go($event, href)">{{ c[key] }}</a></li>
    </ul>
    <div class="navr">
      <button class="lang" :hreflang="other()" @click="setLocale(other())">{{ other() === 'cs' ? 'CZ' : 'EN' }}</button>
      <a href="#" class="btn dark" @click="openDemo">{{ c.demo }}</a>
      <button class="burger" type="button" :aria-expanded="open" :aria-label="c.menu" @click="open = !open"><i /><i /></button>
    </div>
    <ul class="mnav">
      <li v-for="[href, key] in links" :key="href"><a :href="href" @click="go($event, href)">{{ c[key] }}</a></li>
    </ul>
  </nav>
</template>
