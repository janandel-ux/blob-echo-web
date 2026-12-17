<script setup>
// Fotka telefonu se zelenou obrazovkou; obsah echa se vloží přesně do obrazovky.
// screen = poloha obrazovky v % fotky (změřeno z pixelů), radius = zaoblení rohů v % šířky obrazovky.
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  src: String,
  screen: Object, // { l, t, w, h, rx, ry } v % (fotka 1600 × 2000 px)
  dark: Boolean,
  time: { type: String, default: '9:41' },
})
const VW = 250 // virtuální šířka obrazovky v px, obsah se pak zmenší/zvětší
const ZOOM = 1.32 // přiblížení fotky na telefon
const vh = computed(() => Math.round(VW * (props.screen.h * 2000) / (props.screen.w * 1600)))
const box = ref(null)
const scale = ref(1)
let ro
onMounted(() => {
  ro = new ResizeObserver(([e]) => { scale.value = e.contentRect.width / VW })
  ro.observe(box.value)
})
onUnmounted(() => ro && ro.disconnect())
</script>

<template>
  <div class="pphone">
    <div class="pp-zoom" :style="{ transform: `scale(${ZOOM})`, transformOrigin: `${screen.l + screen.w / 2}% ${screen.t + screen.h / 2}%` }">
    <img :src="src" alt="" loading="lazy">
    <div
      ref="box" class="pp-screen"
      :style="{ left: screen.l + '%', top: screen.t + '%', width: screen.w + '%', height: screen.h + '%', borderRadius: screen.rx + '% / ' + screen.ry + '%' }"
    >
      <div class="pp-inner phone-screen" :class="{ dark }" :style="{ width: VW + 'px', height: vh + 'px', transform: `scale(${scale})` }">
        <div class="phone-status"><span>{{ time }}</span><span class="island" /><span class="sig"><i /><i /><i /><b /></span></div>
        <slot />
      </div>
      <span class="pp-glass" />
    </div>
    </div>
  </div>
</template>
