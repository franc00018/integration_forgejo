import { createApp } from 'vue'
import { registerGlobalProperties } from './bootstrap.js'
import AdminSettings from './components/AdminSettings.vue'

const app = createApp(AdminSettings)
registerGlobalProperties(app)
app.mount('#forgejo_prefs')
