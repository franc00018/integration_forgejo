import { createApp } from 'vue'
import { registerGlobalProperties } from './bootstrap.js'
import Dashboard from './views/Dashboard.vue'

document.addEventListener('DOMContentLoaded', function() {
	OCA.Dashboard.register('forgejo_todos', (el, { widget }) => {
		const app = createApp(Dashboard, {
			title: widget.title,
		})
		registerGlobalProperties(app)
		app.mount(el)
	})
})
