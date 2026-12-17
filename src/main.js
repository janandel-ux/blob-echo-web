import { createApp } from 'vue'
import App from './App.vue'
import { reveal } from './directives/reveal.js'
// Písma jsou přímo v projektu (žádné volání Google Fonts → bez přenosu IP adres návštěvníků).
// Bricolage Grotesque: variabilní písmo s osou optické velikosti. Inter: jen latinka + rozšířená latinka (čeština).
import '@fontsource-variable/bricolage-grotesque/opsz.css'
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-500.css'
import '@fontsource/inter/latin-600.css'
import '@fontsource/inter/latin-700.css'
import '@fontsource/inter/latin-ext-400.css'
import '@fontsource/inter/latin-ext-500.css'
import '@fontsource/inter/latin-ext-600.css'
import '@fontsource/inter/latin-ext-700.css'
import './assets/main.css'

createApp(App).directive('reveal', reveal).mount('#app')
