# Contributing to Demiurge.Opus

Contributions, architectural critiques, and UI refinements are welcome.

## Development Workflow

1. Fork or branch from `main`.
2. Install dependencies and start the development server:

```bash
npm install
npm run dev
```

3. Before submitting a pull request, confirm all local verification checks pass:

```bash
npm run typecheck
npm run lint
npm run build
```

## Guidelines

- Maintain zero Unicode emojis in source files, UI copy, and documentation.
- Preserve accessibility standards (`44px` mobile touch targets, keyboard navigation, and `prefers-reduced-motion` support).
- Follow the rough matte obsidian (`#050507`) and translucent frosted-glass palette tokens defined in `src/app/globals.css`.
