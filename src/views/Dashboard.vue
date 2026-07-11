<template>
  <NcDashboardWidget :items="items"
                     :show-more-url="showMoreUrl"
                     :show-more-label="title"
                     :loading="state === 'loading'"
                     :item-menu="itemMenu"
  >
    <template #empty-content>
      <NcEmptyContent v-if="emptyContentMessage"
                      :title="emptyContentMessage"
      >
        <template #icon>
          <component :is="emptyContentIcon" />
        </template>
        <template #action>
          <div v-if="state === 'no-token' || state === 'error'"
               class="connect-button"
          >
            <a v-if="!initialState.oauth_is_possible"
               :href="settingsUrl"
            >
              <NcButton>
                <template #icon>
                  <LoginVariantIcon />
                </template>
                {{ t('integration_forgejo', 'Connect to Forgejo') }}
              </NcButton>
            </a>
            <NcButton v-else
                      @click="onOauthClick"
            >
              <template #icon>
                <LoginVariantIcon />
              </template>
              {{ t('integration_forgejo', 'Connect to {url}', { url: forgejoUrl }) }}
            </NcButton>
          </div>
        </template>
      </NcEmptyContent>
    </template>
  </NcDashboardWidget>
</template>

<script>
import LoginVariantIcon from 'vue-material-design-icons/LoginVariant.vue'
import CheckIcon from 'vue-material-design-icons/Check.vue'
import CloseIcon from 'vue-material-design-icons/Close.vue'

import ForgejoIcon from '../components/icons/ForgejoIcon.vue'

import axios from '@nextcloud/axios'
import { generateUrl, imagePath } from '@nextcloud/router'
import { showError } from '@nextcloud/dialogs'
import { loadState } from '@nextcloud/initial-state'

import NcDashboardWidget from '@nextcloud/vue/components/NcDashboardWidget'
import NcEmptyContent from '@nextcloud/vue/components/NcEmptyContent'
import NcButton from '@nextcloud/vue/components/NcButton'

import { oauthConnect, oauthConnectConfirmDialog } from '../utils.js'

function isPR(item) {
	return item.pull_request !== null && item.pull_request !== undefined
}

export default {
	name: 'Dashboard',

	components: {
		NcDashboardWidget,
		NcEmptyContent,
		NcButton,
		LoginVariantIcon,
	},

	props: {
		title: {
			type: String,
			required: true,
		},
	},

	data() {
		return {
			todos: [],
			loop: null,
			state: 'loading',
			settingsUrl: generateUrl('/settings/user/connected-accounts'),
			themingColor: OCA.Theming?.color?.replace('#', '') ?? '0082C9',
			itemMenu: {
				markDone: {
					text: t('integration_forgejo', 'Mark as done'),
					icon: 'icon-checkmark',
				},
			},
			initialState: loadState('integration_forgejo', 'user-config'),
			windowVisibility: true,
		}
	},

	computed: {
		forgejoUrl() {
			return this.initialState?.url?.replace(/\/+$/, '')
		},
		showMoreUrl() {
			return this.forgejoUrl + '/issues'
		},
		items() {
			return this.todos.map((item) => {
				const isPull = isPR(item)
				const repo = item.repository || {}
				return {
					id: item.id,
					targetUrl: item.html_url,
					avatarUsername: repo.name || '',
					avatarIsNoUser: true,
					overlayIconUrl: imagePath('integration_forgejo', isPull ? 'merge_request.svg' : 'issues.svg'),
					mainText: item.title,
					subText: repo.full_name + ' ' + (isPull ? '!' : '#') + item.number,
				}
			})
		},
		emptyContentMessage() {
			if (this.state === 'no-token') {
				return t('integration_forgejo', 'No Forgejo account connected')
			} else if (this.state === 'error') {
				return t('integration_forgejo', 'Error connecting to Forgejo')
			} else if (this.state === 'ok') {
				return t('integration_forgejo', 'No open issues!')
			}
			return ''
		},
		emptyContentIcon() {
			if (this.state === 'no-token') {
				return ForgejoIcon
			} else if (this.state === 'error') {
				return CloseIcon
			} else if (this.state === 'ok') {
				return CheckIcon
			}
			return CheckIcon
		},
	},

	watch: {
		windowVisibility(newValue) {
			if (newValue) {
				this.launchLoop()
			} else {
				this.stopLoop()
			}
		},
	},

	beforeUnmount() {
		document.removeEventListener('visibilitychange', this.changeWindowVisibility)
	},

	beforeMount() {
		this.launchLoop()
		document.addEventListener('visibilitychange', this.changeWindowVisibility)
	},

	methods: {
		onOauthClick() {
			oauthConnectConfirmDialog(this.forgejoUrl).then((result) => {
				if (result) {
					if (this.initialState.use_popup) {
						this.state = 'loading'
						oauthConnect(this.forgejoUrl, this.initialState.client_id, null, true)
							.then(() => {
								this.stopLoop()
								this.launchLoop()
							})
					} else {
						oauthConnect(this.forgejoUrl, this.initialState.client_id, 'dashboard')
					}
				}
			})
		},
		changeWindowVisibility() {
			this.windowVisibility = !document.hidden
		},
		stopLoop() {
			clearInterval(this.loop)
		},
		async launchLoop() {
			await this.fetchTodos()
			if (this.state === 'loading') {
				this.state = 'error'
			}
			this.loop = setInterval(() => this.fetchTodos(), 60000)
		},
		fetchTodos() {
			return axios.get(generateUrl('/apps/integration_forgejo/todos')).then((response) => {
				this.todos = response.data
				this.state = 'ok'
			}).catch((error) => {
				clearInterval(this.loop)
				if (error.response && error.response.status === 400) {
					this.state = 'no-token'
				} else if (error.response && error.response.status === 401) {
					showError(t('integration_forgejo', 'Failed to get Forgejo todos'))
					this.state = 'error'
				} else {
					showError(t('integration_forgejo', 'Failed to get Forgejo todos'))
					this.state = 'error'
					console.debug(error)
				}
			})
		},
	},
}
</script>

<style scoped lang="scss">
:deep(.connect-button) {
	margin-top: 10px;
}
</style>
