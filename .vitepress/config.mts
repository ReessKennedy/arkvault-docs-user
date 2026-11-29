import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'ArkVault User Guide',
  description: 'Guides to using ArkVault, a native macOS client for Vaultwarden and self-hosted Bitwarden.',
  base: '/vault/docs/',
  cleanUrls: true,
  lastUpdated: true,
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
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
          { text: 'Archive', link: '/usage/archive' },
          { text: 'Attachments', link: '/usage/attachments' },
          { text: 'Autofill Suggestions', link: '/usage/autofill-suggestion' },
          { text: 'Favorites', link: '/usage/favoriting' },
          { text: 'Future Ideas', link: '/usage/future-ideas' },
          { text: 'Keyboard Shortcuts', link: '/usage/keyboard-shortcuts' },
          { text: 'Quick Edit', link: '/usage/quick-edit' },
          { text: 'Requirements', link: '/usage/requirements' },
          { text: 'Settings', link: '/usage/settings' },
          { text: 'Relative Time', link: '/usage/time-ago' },
          { text: 'Tool Recommendations', link: '/usage/tool-recommendations' },
          { text: 'Top', link: '/usage/top' },
          { text: 'Trash', link: '/usage/trash' },
        ],
      },
      { text: 'User Guide', link: '/guides/user-guide' },
      { text: 'Comparisons', link: '/comparisons/' },
    ],
    sidebar: [
      {
        text: 'SPass User Guide',
        items: [
          { text: 'Overview', link: '/' },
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
              { text: 'Archive', link: '/usage/archive' },
              { text: 'Attachments', link: '/usage/attachments' },
              { text: 'Autofill Suggestions', link: '/usage/autofill-suggestion' },
              { text: 'Favorites', link: '/usage/favoriting' },
              { text: 'Future Ideas', link: '/usage/future-ideas' },
              { text: 'Keyboard Shortcuts', link: '/usage/keyboard-shortcuts' },
              { text: 'Quick Edit', link: '/usage/quick-edit' },
              { text: 'Requirements', link: '/usage/requirements' },
              { text: 'Settings', link: '/usage/settings' },
              { text: 'Relative Time', link: '/usage/time-ago' },
              { text: 'Tool Recommendations', link: '/usage/tool-recommendations' },
              { text: 'Top', link: '/usage/top' },
              { text: 'Trash', link: '/usage/trash' },
            ],
          },
          { text: 'User Guide', link: '/guides/user-guide' },
          { text: 'Comparisons', link: '/comparisons/' },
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
