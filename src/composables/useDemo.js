import { ref } from 'vue'

// Sdílený stav modálního okna "Domluvit ukázku".
export const demoOpen = ref(false)
export const openDemo = (e) => { e?.preventDefault?.(); demoOpen.value = true }
export const closeDemo = () => { demoOpen.value = false }
