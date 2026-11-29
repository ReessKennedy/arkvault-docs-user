import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'SPass User Guide',
  description: 'Guides to using SPass, a native macOS client for Vaultwarden and self-hosted Bitwarden.',
  base: '/vault/docs/',
  cleanUrls: true,
  lastUpdated: true,
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'User Guide', link: '/guides/user-guide' },
      { text: 'Comparisons', link: '/comparisons/' },
    ],
    sidebar: [
      {
        text: 'SPass User Guide',
        items: [
          { text: 'Overview', link: '/' },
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
