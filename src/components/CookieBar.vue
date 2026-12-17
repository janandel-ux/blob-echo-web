<script setup>
import { reactive, watch } from 'vue'
import { c, fmt } from '../composables/useCopy.js'
import { consent, bannerOpen, settingsOpen, acceptAll, rejectAll, saveConsent } from '../composables/useConsent.js'

// Pracovní kopie přepínačů v nastavení.
const draft = reactive({ analytics: false, marketing: false })
watch(settingsOpen, (open) => { if (open) Object.assign(draft, { analytics: consent.value.analytics, marketing: consent.value.marketing }) }, { immediate: true })
</script>

<template>
  <Transition name="ck">
    <div v-if="bannerOpen" class="cookie" role="dialog" aria-live="polite" :aria-label="c.ck_title">
      <div class="ck-head">
        <span class="ck-blob" />
        <div>
          <b>{{ c.ck_title }}</b>
          <p v-html="fmt(c.ck_text)" />
        </div>
      </div>

      <div v-if="settingsOpen" class="ck-cats">
        <label class="ck-cat">
          <span><b>{{ c.ck_nec }}</b><small>{{ c.ck_nec_d }}</small></span>
          <span class="tgl on locked" :title="c.ck_always">{{ c.ck_always }}</span>
        </label>
        <label class="ck-cat">
          <span><b>{{ c.ck_an }}</b><small>{{ c.ck_an_d }}</small></span>
          <input v-model="draft.analytics" type="checkbox" class="sw">
        </label>
        <label class="ck-cat">
          <span><b>{{ c.ck_mk }}</b><small>{{ c.ck_mk_d }}</small></span>
          <input v-model="draft.marketing" type="checkbox" class="sw">
        </label>
      </div>

      <div class="ck-btns">
        <button class="btn light" @click="rejectAll">{{ c.ck_reject }}</button>
        <button v-if="settingsOpen" class="btn light" @click="saveConsent(draft)">{{ c.ck_save }}</button>
        <button v-else class="btn light" @click="settingsOpen = true">{{ c.ck_settings }}</button>
        <button class="btn dark" @click="acceptAll">{{ c.ck_accept }}</button>
      </div>
      <a :href="c.ck_policy_href" class="ck-link">{{ c.ck_policy }}</a>
    </div>
  </Transition>
</template>

<style scoped>
.cookie{position:fixed;left:16px;bottom:16px;z-index:90;width:min(420px,calc(100% - 32px));background:#fff;border:1px solid var(--line);border-radius:20px;padding:18px;box-shadow:0 24px 60px -20px rgba(15,29,51,.35);font-size:13px}
.ck-head{display:flex;gap:12px;align-items:flex-start}
.ck-blob{width:26px;height:25px;flex:none;margin-top:2px;background:var(--orange);border-radius:42% 58% 63% 37% / 41% 44% 56% 59%;animation:morph 6s ease-in-out infinite}
.ck-head b{display:block;font:600 15px var(--head);margin-bottom:3px;text-transform:lowercase}
.ck-head p{color:var(--ink2);line-height:1.5}
.ck-cats{display:flex;flex-direction:column;gap:6px;margin-top:14px}
.ck-cat{display:flex;justify-content:space-between;align-items:center;gap:12px;background:var(--paper);border:1px solid var(--line);border-radius:12px;padding:9px 12px;cursor:pointer}
.ck-cat b{display:block;font-size:13px}
.ck-cat small{display:block;color:var(--ink3);font-size:11.5px;line-height:1.4}
.tgl.locked{font-size:11px;font-weight:700;color:var(--ink3);white-space:nowrap}
.sw{appearance:none;-webkit-appearance:none;width:36px;height:21px;border-radius:99px;background:#ddd6cc;position:relative;flex:none;cursor:pointer;transition:background .2s}
.sw::after{content:"";position:absolute;left:3px;top:3px;width:15px;height:15px;border-radius:50%;background:#fff;transition:transform .2s}
.sw:checked{background:var(--ink)}
.sw:checked::after{transform:translateX(15px);background:var(--orange)}
.sw:focus-visible{outline:2px solid var(--orange);outline-offset:2px}
.ck-btns{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:14px}
.ck-btns .btn{justify-content:center;padding:9px 8px;font-size:12.5px}
.ck-link{display:inline-block;margin-top:10px;font-size:11.5px;color:var(--ink3);text-decoration:underline;text-underline-offset:2px}
.ck-enter-active,.ck-leave-active{transition:opacity .35s,transform .35s cubic-bezier(.2,.7,.2,1)}
.ck-enter-from,.ck-leave-to{opacity:0;transform:translateY(16px)}
@media(max-width:600px){
  .cookie{left:8px;right:8px;bottom:8px;width:auto;padding:14px;border-radius:18px;font-size:12.5px;max-height:calc(100vh - 16px);overflow:auto}
  .ck-blob{width:18px;height:17px}
  .ck-head b{font-size:14px}
  .ck-btns{margin-top:12px}
  .ck-btns .btn{padding:9px 4px;font-size:12px}
  .ck-link{margin-top:8px}
}
</style>
