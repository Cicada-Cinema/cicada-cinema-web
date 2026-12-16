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

- Reuben (`font-heading`, used for card and sheet titles) and Florensans (page
  `h1`–`h6`, set in `src/global.css`) are all-caps fonts with only a Regular
  weight: don't add `uppercase` or bold weights to them. Reuben is missing
  `; – — … % € ° ® ™ ©`, which render in a fallback font.
- Body text uses Gill Sans from the visitor's system (it's commercial, so it
  isn't bundled); `--font-sans` in `src/global.css` holds the fallback stack.
- `PAGE_ARCHIVE_ENABLED` (defined in `astro.config.mjs`) hides `/archive` and its
  nav link when false.
