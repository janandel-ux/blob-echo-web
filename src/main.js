import { createApp } from 'vue'
import App from './App.vue'
import { reveal } from './directives/reveal.js'
import './assets/main.css'

createApp(App).directive('reveal', reveal).mount('#app')
