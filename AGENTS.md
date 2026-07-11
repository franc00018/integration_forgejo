# Development

## Setup

```bash
# Install dependencies
npm install --legacy-peer-deps

# Build for development
npm run dev

# Build for production
npm run build

# Lint
npm run lint
npm run stylelint
```

## Project structure

```
.
├── appinfo/         # App metadata and routes
│   ├── info.xml     # Version, dependencies, settings registration
│   └── routes.php   # API route definitions
├── lib/             # PHP backend
│   ├── AppInfo/     # App bootstrap (Application.php)
│   ├── Controller/  # HTTP controllers (ConfigController, ForgejoAPIController)
│   ├── Dashboard/   # Dashboard widget registration
│   ├── Listener/    # Event listeners (reference widget loading)
│   ├── Reference/   # Link preview reference provider
│   ├── Search/      # Unified search providers (issues, MRs, repos)
│   ├── Service/     # Forgejo API client (ForgejoAPIService)
│   └── Settings/    # Admin and personal settings forms
├── src/             # Vue 3 / JavaScript frontend
│   ├── bootstrap.js       # Global property registration (t, n, OC, OCA)
│   ├── dashboard.js       # Dashboard widget entry point
│   ├── personalSettings.js # Personal settings entry point
│   ├── adminSettings.js   # Admin settings entry point
│   ├── popupSuccess.js    # OAuth popup success handler
│   ├── reference.js       # Reference widget dynamic entry point
│   ├── utils.js           # OAuth connect helpers
│   ├── components/        # Vue components
│   │   ├── AdminSettings.vue
│   │   ├── PersonalSettings.vue
│   │   └── icons/         # Custom SVG icon components
│   └── views/             # Widget views
│       ├── Dashboard.vue
│       └── ReferenceForgejoWidget.vue
├── css/             # Static CSS files
├── img/             # Images and icons
├── l10n/            # Translations
├── templates/       # PHP templates (entry points for settings pages)
└── js/              # Built JS output (gitignored)
```

## Tech stack

- **Backend**: PHP 8.1+, Nextcloud OCP APIs
- **Frontend**: Vue 3.5, `@nextcloud/vue` v9, webpack 5
- **Build**: `@nextcloud/webpack-vue-config` v7

## Key dependencies

| Package | Version |
|---------|---------|
| vue | ^3.5.0 |
| @nextcloud/vue | ^9.8.0 |
| @nextcloud/dialogs | ^7.0.0 |
| @nextcloud/initial-state | ^3.0.0 |
| @nextcloud/l10n | ^3.0.0 |
| @nextcloud/router | ^3.0.0 |
| vue-material-design-icons | ^5.3.1 |
| floating-vue | ^5.2.0 |

## OAuth flow

1. User clicks "Connect to Forgejo" → redirects to Forgejo's `/login/oauth/authorize`
2. User authorizes → Forgejo redirects to Nextcloud's `/apps/integration_forgejo/oauth-redirect`
3. `ConfigController::oauthRedirect()` exchanges the code for an access token at `/login/oauth/access_token`
4. Token is stored in Nextcloud user preferences

Forgejo OAuth endpoints differ from GitLab:
- Authorize: `/login/oauth/authorize` (not `/oauth/authorize`)
- Access token: `/login/oauth/access_token` (not `/oauth/token`)
- User info: `/api/v1/user` returns `login` and `full_name` (not `username` and `name`)

## Component API changes

`@nextcloud/vue` v9 (Vue 3) changed several component APIs from v7 (Vue 2):

- `NcCheckboxRadioSwitch`: use `:model-value` / `@update:model-value` instead of `:checked` / `@update:checked`
- `NcDashboardWidget`: replaces `DashboardWidget` from `@nextcloud/vue-dashboard` (removed); `show-more-label` instead of `show-more-text`
- Import paths: use `@nextcloud/vue/components/NcFoo` instead of `@nextcloud/vue/dist/Components/NcFoo.js`
- Tooltip: registered via `floating-vue`'s `VTooltip` directive, not from `@nextcloud/vue/dist/Directives/Tooltip.js`
- CSS: `::v-deep` → `:deep()`

## Local testing with Nextcloud

```bash
# Symlink the app into Nextcloud
sudo ln -sfn $(pwd) /var/www/nextcloud/apps/integration_forgejo

# Enable the app
sudo php /var/www/nextcloud/occ app:enable integration_forgejo

# Check logs
sudo tail -f /var/log/nextcloud/nextcloud.log
```

## Publishing

Bump the version in `appinfo/info.xml` and `CHANGELOG.md`, then create a GitHub release. The CI workflow will build and publish to the Nextcloud app store.
