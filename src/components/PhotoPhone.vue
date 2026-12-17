<script setup>
// Fotka telefonu se zelenou obrazovkou. Obsah echa se perspektivně napne přesně do čtyř rohů
// zelené plochy (homografie → CSS matrix3d), takže sedí i u natočených telefonů.
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  src: String,
  quad: Array, // rohy zelené obrazovky v px fotky [lh, ph, pd, ld] (fotka 1600 × 2000)
  radius: { type: Number, default: 0.107 }, // zaoblení rohů jako podíl šířky obrazovky
  dark: Boolean,
  time: { type: String, default: '9:41' },
})
const IW = 1600, IH = 2000
const VW = 250 // virtuální šířka obrazovky v px
const ZOOM = 1.32 // přiblížení fotky na telefon
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])
const vh = computed(() => {
  const [a, b, c, d] = props.quad
  return Math.round(VW * ((dist(a, d) + dist(b, c)) / 2) / ((dist(a, b) + dist(d, c)) / 2))
})
const centre = computed(() => props.quad.reduce((s, p) => [s[0] + p[0] / 4, s[1] + p[1] / 4], [0, 0]))

const zoomBox = ref(null)
const size = ref([0, 0])
let ro
onMounted(() => {
  ro = new ResizeObserver(([e]) => { size.value = [e.contentRect.width, e.contentRect.height] })
  ro.observe(zoomBox.value)
})
onUnmounted(() => ro && ro.disconnect())

// obdélník VW × vh → čtyřúhelník (Heckbert); rohy lehce roztáhneme přes okraj zelené
const matrix = computed(() => {
  const [W, H] = size.value
  if (!W) return 'scale(0)'
  const [cx, cy] = centre.value
  const p = props.quad.map(([x, y]) => [(cx + (x - cx) * 1.006) / IW * W, (cy + (y - cy) * 1.004) / IH * H])
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = p
  const dx1 = x1 - x2, dx2 = x3 - x2, dy1 = y1 - y2, dy2 = y3 - y2
  const sx = x0 - x1 + x2 - x3, sy = y0 - y1 + y2 - y3
  const den = dx1 * dy2 - dx2 * dy1
  const g = (sx * dy2 - dx2 * sy) / den, h = (dx1 * sy - sx * dy1) / den
  const a = x1 - x0 + g * x1, b = x3 - x0 + h * x3, d = y1 - y0 + g * y1, e = y3 - y0 + h * y3
  const w = VW, hh = vh.value
  return `matrix3d(${[a / w, d / w, 0, g / w, b / hh, e / hh, 0, h / hh, 0, 0, 1, 0, x0, y0, 0, 1].join(',')})`
})
</script>

<template>
  <div class="pphone">
    <div
      ref="zoomBox" class="pp-zoom"
      :style="{ transform: `scale(${ZOOM})`, transformOrigin: `${centre[0] / IW * 100}% ${centre[1] / IH * 100}%` }"
    >
      <img :src="src" alt="" loading="lazy">
      <div class="pp-screen" :style="{ width: VW + 'px', height: vh + 'px', transform: matrix, borderRadius: VW * radius + 'px' }">
        <div class="pp-inner phone-screen" :class="{ dark }" :style="{ width: VW + 'px', height: vh + 'px' }">
          <div class="phone-status"><span>{{ time }}</span><span class="island" /><span class="sig"><i /><i /><i /><b /></span></div>
          <slot />
        </div>
        <span class="pp-glass" />
      </div>
    </div>
  </div>
</template>
