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

## Cloudflare deployment under `/vault/docs/`

This site is built by Cloudflare Pages and served below the existing `arkesra.com` site at:

```text
https://www.arkesra.com/vault/docs/
```

### 1. Configure the Pages project

Connect this GitHub repository to a Pages project and use:

- Framework preset: VitePress, if available
- Production branch: `main`
- Build command: `npm run docs:build`
- Build output directory: `.vitepress/dist`
- Root directory: `/`

VitePress uses `base: '/vault/docs/'`, so its generated links and assets include that subdirectory. The Pages deployment is available at the project hostname, currently `arkvault-docs-user.pages.dev`.

See Cloudflare's [Pages build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/) and [Pages custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/) documentation.

### 2. Create a Worker for the subdirectory route

A Pages hostname does not automatically mount a site below a path on another hostname. Create a small Worker in the `arkesra.com` zone and have it proxy only the documentation path to the Pages hostname. The Worker strips `/vault/docs` before fetching Pages, because Pages serves the generated site from its own root. Cloudflare's [Workers dashboard quickstart](https://developers.cloudflare.com/workers/get-started/dashboard/) covers creating and deploying a Worker from the dashboard.

Use this Module Worker code, replacing the Pages hostname if the project name changes:

```js
const PAGES_ORIGIN = 'https://arkvault-docs-user.pages.dev'
const DOCS_PREFIX = '/vault/docs'

export default {
  async fetch(request) {
    const incoming = new URL(request.url)

    if (
      incoming.pathname !== DOCS_PREFIX &&
      !incoming.pathname.startsWith(`${DOCS_PREFIX}/`)
    ) {
      return fetch(request)
    }

    const upstream = new URL(PAGES_ORIGIN)
    upstream.pathname = incoming.pathname.slice(DOCS_PREFIX.length) || '/'
    upstream.search = incoming.search

    return fetch(new Request(upstream, request))
  },
}
```

This maps requests as follows:

| Main domain request | Pages request |
| --- | --- |
| `/vault/docs/` | `/` |
| `/vault/docs/overview.html` | `/overview.html` |
| `/vault/docs/assets/index-*.js` | `/assets/index-*.js` |

### 3. Add the Worker routes

In the Worker settings, add both routes below so the path works with and without its trailing slash:

```text
www.arkesra.com/vault/docs
www.arkesra.com/vault/docs/*
```

Leave requests outside `/vault/docs` on the existing site. Cloudflare evaluates the most specific matching route first, and route paths are case-sensitive.

See the Cloudflare documentation for [Workers Routes](https://developers.cloudflare.com/workers/configuration/routing/routes/) and the [Workers Fetch API](https://developers.cloudflare.com/workers/runtime-apis/fetch/).

### 4. Verify the deployment

After the Pages build and Worker route are active, check the following URLs:

- `https://www.arkesra.com/vault/docs/`
- `https://www.arkesra.com/vault/docs/overview.html`
- `https://www.arkesra.com/vault/docs/assets/`

The first two should return documentation pages through the main domain. The browser's developer tools should show JavaScript and CSS requests under `/vault/docs/assets/` returning successfully.
