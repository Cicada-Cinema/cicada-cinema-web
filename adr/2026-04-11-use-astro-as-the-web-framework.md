---
status: accepted
date: 2026-04-11
decision-makers: Omar Louis White
---

# Use Astro as the web framework

## Context and Problem Statement

Cicada Cinema is a nonprofit pop-up movie theater in Bloomington, IN, and this repo is its rebuilt website. Before this repo existed, we needed to choose a web framework for the rebuild. The site has to:

- list upcoming screenings and sell tickets through a third-party ticketing service whose widgets are embedded in our pages (see [Ticketing in the README](../README.md#ticketing)), which means loading the service's script and giving it markup with the element IDs it expects
- serve mostly static content pages: mission, get involved, contact, showtimes
- support a few interactive pieces, such as the mobile navigation menu and the newsletter signup form
- let us build components in isolation with Storybook, using shadcn/ui as the component library
- deploy to Cloudflare Workers

Between October 2025 and March 2026 we built prototypes in [`Cicada-Cinema/cicada-website-demos`](https://github.com/Cicada-Cinema/cicada-website-demos):

- **October 2025:** a Next.js app, a plain Vite + React app and an Astro + React app (`apps/simple-tix-demo`) were built side by side. The Next.js and Vite apps were removed on 2025-10-29 and the Astro app was kept.
- **January–March 2026:** a second Next.js app (`apps/ticket-tailor-demo`) was built, deployed to Cloudflare Workers through `@opennextjs/cloudflare`, and developed alongside the Astro app.

This repo was started from the Astro template on 2026-04-11.

## Decision

Build the site with **Astro**, using **React** for reusable UI components.

The choice of React is deliberate but narrow: we write reusable components in React mainly so they can have Storybook stories and use shadcn/ui, not because they need to run in the browser. Most of them render to static HTML on the server and ship no JavaScript.

Scope:

- Pages and layouts are Astro components (`.astro`).
- Reusable UI is React (`.tsx`), rendered on the server only unless the component is interactive.
- Pages are prerendered to static HTML unless they need to be rendered per request.

Non-goals:

- **No UI library other than React.** Astro can mix UI libraries (Vue, Svelte, Solid and others), and that ability was part of why we chose it, as a way out if we ever move off React. It is not something to use day to day. Adding any other UI library needs a new ADR.
- **No single-page-app architecture.** No client-side router, and no React root that wraps the whole site.
- **No browser-side React for components that aren't interactive.**

## Consequences

- Good, because the ticketing widgets embed with a plain `<script>` tag and static markup in an `.astro` component, with no framework workarounds. In the prototypes this was harder to get working in Next.js.
- Good, because most pages are served as static HTML, and JavaScript is only sent for components that need it.
- Good, because a page can opt in to per-request rendering without changing frameworks.
- Good, because we can add another UI library later, or move away from React a piece at a time, without rewriting the site.
- Good, because React components give us Storybook and shadcn/ui.
- Bad, because there are two component formats (`.astro` and `.tsx`), and contributors have to know which to use where. The rules in the Implementation Plan below say which.
- Bad, because many components are React only for Storybook's sake and could be simpler as Astro components. Issue [#170](https://github.com/Cicada-Cinema/cicada-cinema-web/issues/170) tracks Storybook support for Astro components.
- Bad, because each hydrated component is its own React root. React context doesn't reach across them, and props passed to them must be serializable. State shared between interactive components needs a store outside React, such as nanostores.
- Neutral, because Astro has a smaller ecosystem and community than Next.js, so fewer contributors will already know it.

## Implementation Plan

This decision is already in place. The rules below are what new code must follow.

- **Affected paths**:
  - `astro.config.mjs`: `integrations: [react()]`
  - `src/pages/`, `src/layouts/`
  - `src/components/` (React components), `src/components/ui/` (shadcn/ui primitives)
  - `src/components/simpletix/` (embed wrappers written as `.astro`)
  - `src/components/**/__stories__/`
- **Dependencies**: `astro`, `@astrojs/react`, `react`, `react-dom`. Versions are pinned in `package.json`.
- **Patterns to follow**:
  - Pages and layouts are `.astro` files in `src/pages/` and `src/layouts/`.
  - Third-party embeds that rely on a global script and fixed element IDs are `.astro` components. Example: `src/components/simpletix/SimpleTixCalendar.astro`, with its script loaded in the page head the way `src/pages/showtimes.astro` does it.
  - Reusable UI is a React component in `src/components/`, with a story in the `__stories__/` folder next to it. Use it in `.astro` files without a `client:*` directive so it renders to static HTML. Examples: `PhotoGrid.tsx` and `ImageWithText.tsx`, whose doc comments say this.
  - Add a `client:*` directive only to a component that uses React state, effects or event handlers. Example: `<NewsletterSignup client:load />` in `src/pages/index.astro`.
  - Pages are prerendered by default. Add `export const prerender = false` only when a page must decide something at request time. Example: `src/pages/archive.astro`, which returns a 404 when `PAGE_ARCHIVE_ENABLED` is false.
- **Patterns to avoid**:
  - Adding `vue`, `svelte`, `solid-js`, `preact` or `lit`, or their Astro integrations, without a new ADR.
  - Putting `client:*` on a component that has no state or event handlers.
  - Putting `client:*` on a wrapper whose children don't need it. Hydrate the interactive child instead.
  - Client-side routers (for example React Router) or any React root that wraps the whole page.
  - Setting `prerender = false` on a page that could be static.

## Alternatives Considered

- **Next.js**: prototyped twice, first in October 2025 and then as `apps/ticket-tailor-demo` from January to March 2026. The ticketing widgets were harder to get working than in Astro. Running it on Cloudflare Workers also required the third-party `@opennextjs/cloudflare` adapter, where Astro has an official one.
- **Plain Vite + React app**: prototyped in October 2025 and dropped. There was no single deciding problem. Astro offered more out of the box (file-based routing, static output, optional server rendering, official Cloudflare support), and with Vite we would have built or added those ourselves.

## More Information

- Prototypes: [`Cicada-Cinema/cicada-website-demos`](https://github.com/Cicada-Cinema/cicada-website-demos).
- Related decisions, to be recorded as their own ADRs: using shadcn/ui on Base UI, Storybook and Chromatic for components, Cloudflare Workers for hosting, and SimpleTix for ticketing.
- Revisit this decision if:
  - Storybook supports Astro components well enough to replace React for static UI ([#170](https://github.com/Cicada-Cinema/cicada-cinema-web/issues/170)). If that happens, write a new ADR that supersedes the "reusable UI is React" rule.
  - We replace SimpleTix with a ticketing service that works better with another framework.
  - The site needs app-like interactivity across many pages.
- Backfilled on 2026-12-14. The decision was made when this repo was started on 2026-04-11.
