# neil-dandekar.github.io

## Technical Overview

This site is a React single-page application built with Vite and deployed to GitHub Pages.

### Core stack

- React + TypeScript for UI and app structure
- Vite for bundling and build output
- React Router for client-side routing
- `js-yaml` for loading YAML-based content/config
- `marked` for markdown-to-HTML rendering

### Content system

- Content and site metadata are file-driven:
    - `app/public/content/site.yaml`
    - `app/public/content/entries.yaml`
    - `app/public/content/*.md`
- Runtime content loading is handled in `app/src/lib/content.ts`.

### UI + visual systems

- Liquid glass components are implemented with `liquid-glass-react`:
    - https://github.com/rdev/liquid-glass-react
- Background animation is powered by Vanta.js:
    - https://www.vantajs.com/

### Deployment/runtime notes

- GitHub Pages deploys from the built Vite output (`app/dist`) via Actions.
- `app/public/404.html` is used for SPA deep-link fallback on GitHub Pages.
