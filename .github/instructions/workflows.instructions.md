---
description: "Use when editing GitHub Actions, CI, build, Docker publishing, or Azure deployment workflow files in this repository. Covers the nested frontend package path and versioning assumptions."
name: "OnlineStore Workflows"
applyTo: ".github/workflows/**"
---

# Workflow Guidelines

- The buildable frontend project is [online-store-ui](online-store-ui). Workflow steps that install dependencies, build, lint, or build Docker images must `cd online-store-ui` first unless the repository layout changes deliberately.
- Current CI validation is `npm ci` followed by `npm run build` inside `online-store-ui`. Preserve that default path when making workflow changes.
- Docker builds use [online-store-ui/Dockerfile](online-store-ui/Dockerfile) and publish the `onlinestore.estore.ui` image tags.
- Version calculation is delegated to shared actions from `store-engine/OnlineStore.DevOps`. Push and PR flows assume commit or PR titles include version keywords such as `major`, `feature`, `feat`, `minor`, `fix`, `patch`, `refactor`, `test`, or `skip`.
- Azure login and registry push steps depend on repository secrets. Avoid renaming secret references or registry coordinates unless the task explicitly updates the surrounding deployment setup.