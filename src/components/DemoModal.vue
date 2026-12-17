<script setup>
import { ref, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { c, fmt, head, locale } from '../composables/useCopy.js'
import { demoOpen, closeDemo } from '../composables/useDemo.js'

const form = ref(null)
const sent = ref(false)
const SIZES = ['1–10', '11–50', '51–250', '250+']

watch(demoOpen, async (open) => {
  document.body.classList.toggle('locked', open)
  if (open) { sent.value = false; failed.value = false; await nextTick(); setTimeout(() => form.value?.querySelector('input[name=name]')?.focus(), 250) }
})
const onKey = (e) => { if (e.key === 'Escape') closeDemo() }
onMounted(() => document.addEventListener('keydown', onKey))
onUnmounted(() => document.removeEventListener('keydown', onKey))

// Poptávka se posílá přes FormSubmit (statický web na GitHub Pages nemá vlastní server).
// Při první poptávce přijde na info@blob.team e-mail s odkazem na aktivaci; od té chvíle chodí poptávky rovnou.
const TO = 'info@blob.team'
const FORM_ID = '5735c1b6e92ca5cca6f24764987ac779' // alias adresy z aktivačního e-mailu FormSubmit
const sending = ref(false)
const failed = ref(false)
async function submit() {
  if (!form.value.reportValidity() || sending.value) return
  const fd = new FormData(form.value)
  if (fd.get('_honey')) return
  const data = {
    name: fd.get('name'), company: fd.get('company'), email: fd.get('email'), phone: fd.get('phone') || '',
    size: fd.get('size'), areas: fd.getAll('area').join(', '), message: fd.get('message') || '',
    language: locale.value, page: location.href,
    _subject: `echo – poptávka ukázky: ${fd.get('company')}`, _template: 'table', _replyto: fd.get('email'),
  }
  sending.value = true; failed.value = false
  try {
    const r = await fetch(`https://formsubmit.co/ajax/${FORM_ID}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data),
    })
    if (!r.ok) throw new Error(r.status)
    sent.value = true
  } catch {
    failed.value = true
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <div class="modal" :class="{ open: demoOpen }" role="dialog" aria-modal="true" aria-labelledby="demoTitle">
    <div class="scrim" @click="closeDemo" />
    <div class="sheet">
      <button class="x" :aria-label="c.close" @click="closeDemo">×</button>
      <div class="side">
        <h3 id="demoTitle" v-html="head(c.m_title)" />
        <p>{{ c.m_lead }}</p>
        <ol><li v-for="s in c.m_steps" :key="s">{{ s }}</li></ol>
        <div class="blob" />
      </div>
      <form ref="form" :class="{ sent }" novalidate @submit.prevent="submit">
        <h4 class="fld">{{ c.demo }}</h4>
        <label class="f fld"><span>{{ c.m_name }}</span><input name="name" required autocomplete="name"></label>
        <label class="f fld"><span>{{ c.m_company }}</span><input name="company" required autocomplete="organization"></label>
        <label class="f fld"><span>{{ c.m_email }}</span><input name="email" type="email" required autocomplete="email"></label>
        <label class="f fld"><span>{{ c.m_phone }}</span><input name="phone" type="tel" autocomplete="tel"></label>
        <div class="f full fld"><span>{{ c.m_size }}</span>
          <div class="opts"><label v-for="(s, i) in SIZES" :key="s"><input type="radio" name="size" :value="s" :checked="i === 1"><span>{{ s }}</span></label></div>
        </div>
        <div class="f full fld"><span v-html="fmt(c.m_area)" />
          <div class="opts"><label v-for="[v, label] in c.m_areas" :key="v"><input type="checkbox" name="area" :value="v"><span>{{ label }}</span></label></div>
        </div>
        <label class="f full fld"><span>{{ c.m_msg }}</span><textarea name="message" :placeholder="c.m_ph" /></label>
        <label class="consent fld"><input type="checkbox" name="consent" required><span>{{ c.m_consent }}</span></label>
        <input type="text" name="_honey" tabindex="-1" autocomplete="off" class="hp" aria-hidden="true">
        <button class="btn orange fld" type="submit" :disabled="sending">{{ sending ? c.m_sending : c.m_send }}</button>
        <p v-if="failed" class="ferr fld">{{ c.m_err }} <a :href="'mailto:' + TO">{{ TO }}</a></p>
        <div class="thanks"><div class="blob" /><h4>{{ c.m_thx }}</h4><p class="small" style="margin-top:6px;font-size:14px" v-html="fmt(c.m_thx_p)" /></div>
      </form>
    </div>
  </div>
</template>
