<script setup>
import { c } from '../composables/useCopy.js'
</script>

<template>
  <div class="marquee" aria-hidden="true">
    <div class="track">
      <span v-for="(x, i) in [...c.done, ...c.done]" :key="i" class="chip"><b>✓</b>{{ x }}</span>
    </div>
  </div>
</template>
