<script setup>
import Logo from './Logo.vue'
import { c, locale, setLocale } from '../composables/useCopy.js'
import { openDemo } from '../composables/useDemo.js'

const links = [['#setup', 'n_setup'], ['#how', 'n_how'], ['#why', 'n_why'], ['#safe', 'n_safe'], ['#start', 'n_start'], ['#us', 'n_us']]
const other = () => (locale.value === 'cs' ? 'en' : 'cs')
</script>

<template>
  <nav>
    <Logo :sub="c.by" />
    <ul>
      <li v-for="[href, key] in links" :key="href"><a :href="href">{{ c[key] }}</a></li>
    </ul>
    <div class="navr">
      <button class="lang" :hreflang="other()" @click="setLocale(other())">{{ other() === 'cs' ? 'CZ' : 'EN' }}</button>
      <a href="#" class="btn dark" @click="openDemo">{{ c.demo }}</a>
    </div>
  </nav>
</template>
