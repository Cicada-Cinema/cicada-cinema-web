# CLAUDE.md

Only what an agent can't learn by reading the repo belongs here. Versions, file
layout and script lists live in their own files (package.json, astro.config.mjs,
etc.) — read those instead of copying them here, so this file can't go stale.

## Commands

- Scripts are in `package.json`. CI runs `lint`, `format:check`, `astro:check`
  and `test:unit`; run the same before opening a PR.
- `pnpm test` also runs the Storybook browser tests, which need
  `pnpm exec playwright install chromium`. Use `pnpm test:unit` for unit tests only.
- Deploy with `pnpm run deploy`. Plain `pnpm deploy` is a built-in pnpm command
  that does not run the script.

## Conventions

- New `src/lib/*.ts` files need unit tests in `src/lib/__test__/`.
- Stories go in a `__stories__/` folder inside the component's directory.
- PR titles must follow Conventional Commits (enforced in CI).
- shadcn components here are built on Base UI (`@base-ui/react`), not Radix.
- Tailwind v4 is configured in `src/global.css`, not a `tailwind.config.*` file.

## Gotchas

- Reuben (headings) and Florensans (body) are all-caps fonts with only a
  Regular weight: don't add `uppercase` or bold weights. Reuben is missing
  `; – — … % € ° ® ™ ©`, which render in a fallback font.
- `PAGE_ARCHIVE_ENABLED` (defined in `astro.config.mjs`) hides `/archive` and its
  nav link when false.
