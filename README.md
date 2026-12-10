# Cicada Cinema

Cicada Cinema is a nonprofit pop-up movie theater in Bloomington, IN. This repo is the source for the Cicada Cinema website.

---

## Tech Stack

| Layer | Tool |
| --- | --- |
| Framework | [Astro](https://docs.astro.build) |
| UI | [React](https://react.dev) + [shadcn/ui](https://ui.shadcn.com) |
| Styling | [Tailwind CSS](https://tailwindcss.com) (Vite plugin) |
| Deployment | [Cloudflare Workers](https://workers.cloudflare.com) |
| Component development | [Storybook](https://storybook.js.org) + [Chromatic](https://www.chromatic.com) |
| Testing | [Vitest](https://vitest.dev) + [Playwright](https://playwright.dev) |
| Package manager | [pnpm](https://pnpm.io) |

---

## Prerequisites

- **Node.js** 22.23.4 or newer on 22.x, or 24.16 or newer on 24.x
- **pnpm** — the exact version is pinned in the `packageManager` field of [`package.json`](package.json). Run `corepack enable` to have Node's Corepack use that version, or see the [installation instructions](https://pnpm.io/installation).

---

## Getting Started

```sh
pnpm install
cp .env.example .env   # optional, see Environment Variables
pnpm dev               # → http://localhost:4321
```

To browse and develop components in isolation, run Storybook alongside the dev server:

```sh
pnpm storybook # → http://localhost:6006
```

---

## Environment Variables

Local settings go in `.env`, which is not committed. [`.env.example`](.env.example) lists each variable with an explanation. The site runs without a `.env` file.

---

## Project Structure

```text
src/
├── assets/          # Fonts and other assets processed by the build
├── components/      # Site components
│   ├── icons/       # Icon components
│   ├── simpletix/   # SimpleTix widget markup
│   └── ui/          # Base UI components (shadcn/ui)
├── layouts/         # Page layout wrappers
├── lib/             # Shared logic and utilities
├── pages/           # Routes
├── stories/         # Storybook docs and design tokens
├── types/           # Shared TypeScript types
└── global.css       # Global styles and theme tokens
```

Astro uses file-based routing — every `.astro` file in `src/pages/` becomes a route.

---

## Adding UI Components

This project uses [shadcn/ui](https://ui.shadcn.com) for base components. To add a new component:

```sh
pnpm shadcn add <component-name>
```

Components land in `src/components/ui/`. Configuration lives in [`components.json`](components.json).

Please add a Storybook story for any new component so it can be reviewed and tested visually.

---

## Contributing

1. Branch off `main` for your changes
2. Open a pull request — Chromatic will automatically post a visual diff for any component changes
3. Keep PRs focused and scoped to one concern

If you need Cloudflare deployment access or have questions about the project, reach out to the project lead.

---

## Ticketing

The `/showtimes` page embeds [SimpleTix](https://www.simpletix.com)'s widget to list events. The widget's script and stylesheet load from SimpleTix in [`showtimes.astro`](src/pages/showtimes.astro), and the markup it reads lives in `src/components/simpletix/`. Each component there hard-codes Cicada Cinema's SimpleTix application ID, so a change to the ID has to be made in all of them.

---

## Deployment

The site is deployed through Cloudflare Workers, configured in [`wrangler.jsonc`](wrangler.jsonc). Deployment access requires a Cloudflare account.

To deploy manually as a fallback (both scripts build the site first):

```sh
pnpm run deploy           # production
pnpm run deploy:preview   # upload a version without making it live
```

Use `pnpm run deploy`, not `pnpm deploy`, which is a built-in pnpm command that does something else.
