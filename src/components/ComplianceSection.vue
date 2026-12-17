<script setup>
import Icon from './Icon.vue'
import { c, fmt, head } from '../composables/useCopy.js'
import { logo } from '../logos.js'
</script>

<template>
  <section id="compliance" class="band">
    <div class="wrap">
      <div class="center">
        <span class="pill" v-reveal>{{ c.c_pill }}</span>
        <h2 v-reveal="1" v-html="head(c.c_title)" />
        <p class="lead" v-reveal="2" v-html="fmt(c.c_lead)" />
      </div>
      <div class="seals seals-min">
        <div v-for="([seal, region], i) in c.seals" :key="seal" class="seal-min" v-reveal="Math.min(i % 4, 3) || undefined">
          <div class="seal"><b>{{ seal }}</b></div>
          <small>{{ region }}</small>
        </div>
      </div>
      <div class="trustrow" v-reveal>
        <span v-for="[icon, text] in c.trust" :key="text"><Icon :name="icon" raw />{{ text }}</span>
      </div>
      <div class="integr" v-reveal>
        <h4>{{ c.c_int }}</h4>
        <div class="marq" aria-label="integrations">
          <div class="marq-track">
            <span v-for="(l, i) in [...c.logos, ...c.logos]" :key="i" :class="{ lg: logo(l) }" :aria-hidden="i >= c.logos.length">
              <template v-if="logo(l)"><img :src="logo(l).src" :alt="logo(l).alt"><b v-if="logo(l).label">{{ logo(l).label }}</b></template><template v-else>{{ l }}</template>
            </span>
          </div>
        </div>
        <span class="marq-more">{{ c.logos_more }}</span>
      </div>
    </div>
  </section>
</template>
