# Repository Guidelines

## Project Structure & Module Organization
- `app/src`: React + TypeScript application code.
- `app/src/components`: shared UI shell/components.
- `app/src/pages`: route-level pages (`HomePage`, `ThoughtsPage`, etc.).
- `app/src/lib`: content loading and app-level hooks/providers.
- `app/public/content`: file-driven content (`site.yaml`, `entries.yaml`, `*.md` entries).
- `app/public/assets`: static media assets.
- `app/dist`: generated build output (do not edit by hand).
- `codex/`: engineering artifacts (`feats/` specs, `feature-summaries/`, and migration logs).
- `.github/workflows`: CI/CD pipelines for PR checks and Pages deploy.

## Build, Test, and Development Commands
- `npm ci --prefix app`: install dependencies from lockfile.
- `npm run dev --prefix app`: run Vite dev server (default `http://localhost:5173`).
- `npm run build --prefix app`: run TypeScript build checks and produce `app/dist`.
- `npm run preview --prefix app`: preview the production build locally.

PR CI runs the same install/build flow and a runtime guard (`.github/workflows/pr-checks.yml`) that blocks reintroduction of legacy runtime directories/files.

## Coding Style & Naming Conventions
- Follow `.editorconfig`: 4-space indentation, LF line endings, trailing whitespace trimmed.
- TypeScript is `strict` (`app/tsconfig.json`); keep types explicit at module boundaries.
- Use `PascalCase` for React component/page files (`Shell.tsx`, `ExperiencePage.tsx`).
- Use `camelCase` for utility modules (`content.ts`, `hooks.tsx`).
- Keep route and content slug conventions aligned (for example, `/thoughts/:slug/` maps to `app/public/content/<slug>.md`).

## Testing Guidelines
- No dedicated unit-test runner is configured yet.
- Required quality gate: `npm run build --prefix app` must pass before opening a PR.
- Manually verify core routes after changes: `/`, `/experience/`, `/thoughts/`, and `/thoughts/:slug/`.
- If you add tests, use co-located `*.test.ts` or `*.test.tsx` files under `app/src`.

## Commit & Pull Request Guidelines
- Use the existing commit style seen in history: `feat(scope): ...`, `fix(scope): ...`, `chore: ...`.
- Keep commits focused, imperative, and scoped to one concern.
- For non-trivial changes, add/update a spec in `codex/feats/<feature>/spec.md`.
- Before merge, add a matching summary in `codex/feature-summaries/<feature>.md`.
- PRs should include:
  - concise summary of behavior changes,
  - impacted paths (for example `app/src/pages/*`, `app/public/content/*`),
  - links to updated `codex` spec/summary docs when applicable,
  - validation steps run (`npm run build --prefix app`),
  - before/after screenshots for visible UI updates.
