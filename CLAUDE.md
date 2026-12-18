# CLAUDE.md

Only what an agent can't learn by reading the repo belongs here. Versions, file
layout and script lists live in their own files (package.json, astro.config.mjs,
etc.) — read those instead of copying them here, so this file can't go stale.

## Commands

- Scripts are in `package.json`. CI runs `lint`, `format:check`, `astro:check`
  and `test:unit`; run the same before opening a PR.
- `pnpm test` also runs the Storybook browser tests, which need
  `pnpm exec playwright install chromium`. Use `pnpm test:unit` for unit tests only.
- Deploy with `pnpm deploy:prod`. Plain `pnpm deploy` is a built-in pnpm command,
  not a script in this repo.

## Conventions

- New `src/lib/*.ts` files need unit tests in `src/lib/__test__/`.
- Stories go in a `__stories__/` folder inside the component's directory.
- PR titles must follow Conventional Commits (enforced in CI).
- shadcn components here are built on Base UI (`@base-ui/react`), not Radix.
- Tailwind v4 is configured in `src/global.css`, not a `tailwind.config.*` file.

## Gotchas

- Florensans is the heading font: `h1`–`h6` get it from `src/global.css`, other
  elements use `font-heading`. It is all-caps with only a Regular weight: don't
  add `uppercase` or bold weights.
- Body text is Gill Sans MT Std, self-hosted in `src/assets/fonts/gill-sans/`
  with weights 300, 400, 500, 700 and 900 (no 600 or 800), each with an italic.
- Feature flags are `envField`s in `astro.config.mjs` (`PAGE_ARCHIVE_ENABLED`,
  `PAGE_GET_INVOLVED_ENABLED`, `PAGE_CONTACT_ENABLED`,
  `SECTION_BEFORE_YOU_GO_ENABLED`). When false they hide the page or section and
  its nav and footer links. A gated page must set `prerender = false` so it can
  return a 404.
