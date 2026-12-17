<script setup>
defineProps({ sub: String })
</script>

<template>
  <a href="#top" class="logo">echo<span class="blobdot" /><small v-if="sub">{{ sub }}</small></a>
</template>
