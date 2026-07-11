import { registerWidget } from '@nextcloud/vue/components/NcRichText'
import { linkTo } from '@nextcloud/router'
import { getRequestToken } from '@nextcloud/auth'

__webpack_nonce__ = btoa(getRequestToken())
__webpack_public_path__ = linkTo('integration_forgejo', 'js/')

registerWidget('integration_forgejo', async (el, { richObjectType, richObject, accessible }) => {
	const { createApp } = await import(/* webpackChunkName: "reference-lazy" */'vue')
	const { VTooltip } = await import(/* webpackChunkName: "reference-lazy" */'floating-vue')
	const { default: ReferenceForgejoWidget } = await import(/* webpackChunkName: "reference-lazy" */'./views/ReferenceForgejoWidget.vue')
	const { translate: t, translatePlural: n } = await import(/* webpackChunkName: "reference-lazy" */'@nextcloud/l10n')
	const app = createApp(ReferenceForgejoWidget, {
		richObjectType,
		richObject,
		accessible,
	})
	app.directive('tooltip', VTooltip)
	app.mixin({ methods: { t, n } })
	app.mount(el)
})
