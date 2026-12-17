<script setup>
import icons from '../icons.js'
defineProps({ name: String, lite: Boolean, raw: Boolean })
</script>

<template>
  <i v-if="raw" class="raw-ico"><svg viewBox="0 0 24 24" aria-hidden="true" v-html="icons[name]" /></i>
  <span v-else class="ico" :class="{ lite }"><svg viewBox="0 0 24 24" aria-hidden="true" v-html="icons[name]" /></span>
</template>
