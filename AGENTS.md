# Project Guidelines

## Workspace Layout

- The actual application lives in [online-store-ui](online-store-ui); the repository root mainly holds shared metadata and GitHub workflows.
- Run Node commands from [online-store-ui](online-store-ui), not from the repository root.
- Start route and provider changes from [online-store-ui/src/App.tsx](online-store-ui/src/App.tsx) and [online-store-ui/src/AppRoutes.tsx](online-store-ui/src/AppRoutes.tsx).
- Start GraphQL transport or auth-header changes from [online-store-ui/src/client.tsx](online-store-ui/src/client.tsx) and [online-store-ui/src/services/AuthProvider.tsx](online-store-ui/src/services/AuthProvider.tsx).

## Build And Validate

- Install dependencies with `npm ci` in `online-store-ui`.
- Main validation commands are `npm run build` and `npm run lint` in `online-store-ui`.
- Local development uses `npm run dev`; Vite dev and preview are pinned to port `8080` in [online-store-ui/vite.config.ts](online-store-ui/vite.config.ts).
- No test command is configured in [online-store-ui/package.json](online-store-ui/package.json); do not invent a test step unless the task adds one.

## Architecture

- This is a React 18 + TypeScript + Vite frontend using React Router, React-Bootstrap, and Apollo Client.
- Feature pages live under [online-store-ui/src/pages](online-store-ui/src/pages); reusable UI building blocks live under [online-store-ui/src/component](online-store-ui/src/component).
- Page-specific GraphQL queries and mutations are usually wrapped in colocated hooks under `pages/**/hooks` instead of being embedded directly in page components.
- Authentication is localStorage-backed through [online-store-ui/src/services/AuthContext.tsx](online-store-ui/src/services/AuthContext.tsx) and [online-store-ui/src/services/AuthProvider.tsx](online-store-ui/src/services/AuthProvider.tsx).

## Repo-Specific Conventions

- Preserve the current folder structure and naming even when it is inconsistent with newer conventions; this repo uses many `.tsx` files for non-JSX helpers and types.
- Shared list UIs are driven by field-definition arrays plus shared table, grid, sorting, and pagination components. Extend the field config first before duplicating render logic.
- Error handling often maps GraphQL `extensions.code` values to toast messages through the toast context rather than central exception utilities.
- Several flows persist UI state in localStorage, including `token`, `expiration`, `email`, `roles`, `productState`, and `cartList`. Check cross-page impact before changing key names or shapes.

## References

- See [README.md](README.md) for the top-level entry point.
- See [online-store-ui/README.md](online-store-ui/README.md) for the frontend package scaffold.
- See [.github/workflows](.github/workflows) for CI, build, and Docker publishing behavior.