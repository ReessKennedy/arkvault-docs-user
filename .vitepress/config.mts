import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'ArkVault User Guide',
  description: 'Guides to using ArkVault, a native macOS client for Vaultwarden and self-hosted Bitwarden.',
  base: '/vault/docs/',
  cleanUrls: false,
  lastUpdated: true,
  themeConfig: {
    search: {
      provider: 'local',
    },
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Overview', link: '/overview.html' },
      {
        text: 'Benefits',
        items: [
          { text: 'Native - Low Memory', link: '/benefits/native-lightweight' },
          { text: 'Open Source', link: '/benefits/open-source' },
          { text: 'Privacy', link: '/benefits/privacy' },
          { text: 'Tables View', link: '/benefits/table-view' },
          { text: 'Track Record', link: '/benefits/track-record' },
        ],
      },
      {
        text: 'Using ArkVault',
        items: [
          { text: 'Requirements', link: '/usage/requirements' },
          { text: 'Browser Extensions', link: '/usage/browser-extension' },
          { text: 'Settings', link: '/usage/settings' },
          { text: 'Archive', link: '/usage/archive' },
          { text: 'Attachments', link: '/usage/attachments' },
          { text: 'Favorites', link: '/usage/favoriting' },
          { text: 'Keyboard Shortcuts', link: '/usage/keyboard-shortcuts' },
          { text: 'Quick Edit', link: '/usage/quick-edit' },
          { text: 'Relative Time', link: '/usage/time-ago' },
          { text: 'TOTP', link: '/usage/totp' },
          { text: 'Trash', link: '/usage/trash' },
          { text: 'Future Ideas', link: '/usage/future-ideas' },
        ],
      },
    ],
    sidebar: [
      {
        text: 'Overview',
        link: '/overview.html',
      },
      {
        text: 'Benefits',
        collapsed: false,
        items: [
          { text: 'Native - Low Memory', link: '/benefits/native-lightweight' },
          { text: 'Open Source', link: '/benefits/open-source' },
          { text: 'Privacy', link: '/benefits/privacy' },
          { text: 'Tables View', link: '/benefits/table-view' },
          { text: 'Track Record', link: '/benefits/track-record' },
        ],
      },
      {
        text: 'Using ArkVault',
        collapsed: false,
        items: [
          { text: 'Requirements', link: '/usage/requirements' },
          { text: 'Browser Extensions', link: '/usage/browser-extension' },
          { text: 'Settings', link: '/usage/settings' },
          { text: 'Archive', link: '/usage/archive' },
          { text: 'Attachments', link: '/usage/attachments' },
          { text: 'Favorites', link: '/usage/favoriting' },
          { text: 'Keyboard Shortcuts', link: '/usage/keyboard-shortcuts' },
          { text: 'Quick Edit', link: '/usage/quick-edit' },
          { text: 'Relative Time', link: '/usage/time-ago' },
          { text: 'TOTP', link: '/usage/totp' },
          { text: 'Trash', link: '/usage/trash' },
          { text: 'Future Ideas', link: '/usage/future-ideas' },
        ],
      },
      {
        text: 'Resources',
        collapsed: false,
        items: [
          { text: 'Password Overwhelm', link: '/resources/password-overwhelm' },
          { text: 'Security Incidents', link: '/resources/security-incidents' },
        ],
      },
    ],
    outline: [2, 3],
    socialLinks: [{ icon: 'github', link: 'https://github.com/arkvault/arkvault' }],
    footer: {
      message: 'ArkVault is not affiliated with Bitwarden, Inc. or the Vaultwarden project on github.',
      copyright: 'Ark Vault User Guide',
    },
  },
})
