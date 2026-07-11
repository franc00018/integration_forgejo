# Forgejo integration into Nextcloud

This app adds a dashboard item to see your most important Forgejo notifications and a unified search provider for repositories, issues and merge requests.

## Requirements

- Nextcloud 28 to 34
- PHP 8.1+
- Node.js 18+ (for building)

## Configuration

### User settings

The account configuration happens in the "Connected accounts" user settings section. It requires to create a personal access token in your Forgejo settings (at least `read:user`, `read:api`, `read:repository` scopes).

A link to the "Connected accounts" user settings section will be displayed in the widget for users who didn't configure a Forgejo account.

### Admin settings

There also is a "Connected accounts" **admin** settings section if you want to allow your Nextcloud users to use OAuth to authenticate to a specific Forgejo instance. To set it up:

1. Go to your Forgejo instance → Settings → Applications → create a new OAuth app
2. Set the redirect URI to `https://your-nextcloud.example.com/apps/integration_forgejo/oauth-redirect`
3. Give it `read:user`, `read:api`, `read:repository` scopes
4. Copy the Application ID and Application secret into the admin settings form
5. Set the Forgejo instance URL

Once configured, users will see a "Connect to Forgejo" button in their personal settings.

## Features

- **Dashboard widget** — displays recent Forgejo notifications and repositories
- **Unified search** — search for repositories, issues, and merge requests across your Forgejo instance
- **Link previews** — Forgejo issue and merge request URLs are enriched in Talk, Text, and Deck
- **Navigation link** — optionally add a Forgejo link to the Nextcloud top navigation
- **OAuth and personal access token** authentication

## Development

See [AGENTS.md](AGENTS.md) for development instructions.

## License

AGPL-3.0 for PHP backend, MIT for JavaScript/Vue frontend.
