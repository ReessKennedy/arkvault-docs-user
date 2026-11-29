# ArkVault User Guide

This repository contains the VitePress source for the ArkVault user guide. The site is configured for the `/vault/docs/` URL path on the main website.

## Local development

Requires Node.js 20 or later.

```sh
npm ci
npm run docs:dev
```

Build and preview the static site locally:

```sh
npm run docs:build
npm run docs:preview
```

## Cloudflare Pages build settings

Connect this GitHub repository to a Pages project and use:

- Framework preset: VitePress
- Production branch: `main`
- Build command: `npm run docs:build`
- Build output directory: `.vitepress/dist`
- Root directory: `/`

VitePress uses the `/vault/docs/` base path so its links and assets work when served below the main site's root. The Pages project also receives a `*.pages.dev` hostname. To make the guide appear at `/vault/docs/` on the main domain, route that path to the Pages project (for example, through a small Worker on the existing domain). A Pages project hostname by itself does not mount the site under a path on another hostname.
