import { createApp } from 'vue'
import { registerGlobalProperties } from './bootstrap.js'
import PersonalSettings from './components/PersonalSettings.vue'

const app = createApp(PersonalSettings)
registerGlobalProperties(app)
app.mount('#forgejo_prefs')
