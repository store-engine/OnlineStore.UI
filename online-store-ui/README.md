# Online Store UI

React + TypeScript + Vite frontend for the OnlineStore platform.

## Scripts

Run commands from `online-store-ui`:

```bash
npm ci
npm run dev
```

### Quality checks

```bash
npm run lint
npm run build
```

## Unit testing

Unit tests use **Vitest + React Testing Library + jsdom** and are isolated from backend services.

```bash
# run once (CI mode)
npm run test

# watch mode
npm run test:watch

# coverage report
npm run test:coverage
```
