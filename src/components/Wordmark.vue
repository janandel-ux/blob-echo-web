<script setup>
// Logo echo s blob tečkou. Velikost se řídí font-size rodiče, nebo prop size.
defineProps({ size: String, light: Boolean })
</script>

<template>
  <span class="wm" :class="{ light }" :style="size ? { fontSize: size } : null">echo<span class="wm-dot" /></span>
</template>
