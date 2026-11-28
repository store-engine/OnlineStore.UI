---
description: "Use when editing the OnlineStore React frontend, including pages, components, Apollo hooks, routing, styling, auth, or local UI state. Covers the online-store-ui/src structure and repo-specific frontend patterns."
name: "OnlineStore Frontend"
applyTo: "online-store-ui/src/**"
---

# Frontend Guidelines

- Keep the existing composition boundaries: app bootstrapping in [online-store-ui/src/App.tsx](online-store-ui/src/App.tsx), routing in [online-store-ui/src/AppRoutes.tsx](online-store-ui/src/AppRoutes.tsx), shared UI under [online-store-ui/src/component](online-store-ui/src/component), feature pages under [online-store-ui/src/pages](online-store-ui/src/pages), and auth or transport code under [online-store-ui/src/services](online-store-ui/src/services).
- Prefer extending or adding feature hooks under `pages/**/hooks` for GraphQL work instead of embedding new Apollo operations directly inside page components.
- Reuse the existing toast-driven error pattern when surfacing API failures. Existing pages commonly translate GraphQL `extensions.code` values into user-facing messages via the toast context.
- Match the established UI stack before introducing new abstractions: React-Bootstrap components plus exported style objects such as [online-store-ui/src/pages/Management/MngStyle.tsx](online-store-ui/src/pages/Management/MngStyle.tsx) and [online-store-ui/src/pages/Products/ProductStyle.tsx](online-store-ui/src/pages/Products/ProductStyle.tsx).
- Table and grid screens usually share the same ingredients: view state, pagination state, sort descriptors, field-definition arrays, and shared renderers. Check [online-store-ui/src/pages/Products/Products.tsx](online-store-ui/src/pages/Products/Products.tsx) and [online-store-ui/src/pages/Management/MngProducts/MngProducts.tsx](online-store-ui/src/pages/Management/MngProducts/MngProducts.tsx) before reshaping list pages.
- Treat localStorage-backed state as shared contract, not local implementation detail. Changing keys such as `productState`, `cartList`, or `roles` can affect multiple pages.
- Make incremental type improvements inside the touched slice when practical, but do not widen a task into a repo-wide `any` cleanup.