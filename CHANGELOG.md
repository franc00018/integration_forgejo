# Change Log
All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](http://keepachangelog.com/)
and this project adheres to [Semantic Versioning](http://semver.org/).

## [Unreleased]

## 1.1.0 – 2026-07-11

### Changed

- Updated Nextcloud compatibility from NC 26-28 to NC 28-34
- Migrated frontend from Vue 2 to Vue 3
- Upgraded `@nextcloud/vue` from v7 to v9
- Removed deprecated `@nextcloud/vue-dashboard` (replaced by `NcDashboardWidget` from `@nextcloud/vue`)
- Removed deprecated `@nextcloud/moment` (replaced by native `Date`/`Intl`)
- Upgraded `@nextcloud/dialogs` from v4 to v7
- Upgraded `@nextcloud/l10n`, `@nextcloud/router`, `@nextcloud/initial-state` to v3
- Upgraded `@nextcloud/auth`, `@nextcloud/axios` to v2.6
- Upgraded `vue-material-design-icons` to v5.3.1
- Upgraded build tooling: webpack-vue-config v7, vue-loader v17, webpack-cli v6
- Updated Node.js engine requirement to v18+

### Fixed

- Fixed `NcCheckboxRadioSwitch` API: `:checked`/`@update:checked` → `:model-value`/`@update:model-value` (v9 API)
- Fixed Forgejo OAuth endpoints: `/oauth/authorize` → `/login/oauth/authorize`, `/oauth/token` → `/login/oauth/access_token`
- Fixed user API field mapping: Forgejo returns `login`/`full_name` (not `username`/`name`)
- Fixed nullable `ISearchQuery::getTerm()` return value in search providers (NC 28+ API change)
- Fixed copy-paste bugs in issue and merge request search providers
- Fixed tooltip directive registration using `floating-vue` for Vue 3
- Fixed CSS deep selectors: `::v-deep` → `:deep()`

## 1.0.0 – 2023-12-20

### Changed

- Initial release based on work from Julien Veyssier (gitlab_integration)
