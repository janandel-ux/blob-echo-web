<script setup>
// Rámeček iPhonu; obsah obrazovky se vkládá přes slot.
defineProps({ time: { type: String, default: '9:41' }, dark: Boolean, tilt: { type: Number, default: 0 } })
</script>

<template>
  <div class="phone" :style="{ transform: tilt ? `rotate(${tilt}deg)` : null }">
    <div class="phone-screen" :class="{ dark }">
      <div class="phone-status"><span>{{ time }}</span><span class="island" /><span class="sig"><i /><i /><i /><b /></span></div>
      <slot />
    </div>
  </div>
</template>
