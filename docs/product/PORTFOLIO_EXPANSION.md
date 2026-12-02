# Portfolio expansion

Draft — 2026-12-02. Not a published case study.

## Agroforesta — web catalogue

**Proposed English description:** A product catalogue built with Next.js and Supabase, with server-rendered featured products and category-based browsing.

**Evidence:** [Public homepage implementation](https://github.com/pascal1010100/catalogo-agroforesta/blob/main/app/page.tsx) queries featured products and joins category names on the server; [package manifest](https://github.com/pascal1010100/catalogo-agroforesta/blob/main/package.json) declares Next.js, TypeScript, Supabase and TanStack Query.

**Status:** Source reviewed; deployment, runtime behavior, screenshots and publication rights for brand assets not verified.

## Agroforesta — mobile companion

**Proposed English description:** An Expo-based mobile application codebase with routing, authentication and state-management dependencies.

**Evidence:** [Public package manifest](https://github.com/pascal1010100/catalogo-agroforesta-native/blob/main/package.json) declares Expo, Expo Router, Clerk, TanStack Query and Zustand.

**Status:** Dependencies reviewed only; functional authentication, release distribution and screenshots not verified. Decide whether to group with the web project after runtime QA.

## Release checklist

- [ ] Confirm public demo URLs and project-owner permission to publish brand assets.
- [ ] Capture authentic desktop and mobile screenshots; remove private data.
- [ ] Verify core journeys and record review date.
- [ ] Add eligible cases to `src/data/projects.ts` using existing evidence schema.
- [ ] Review repository catalogue and generated evidence workflow.
- [ ] Preserve existing cases; review ordering with regression tests.
- [ ] Run typecheck, build and relevant E2E checks before merge.
- [ ] Prepare consistent platform-specific descriptions for approved cases only.

Do not publish client-private screenshots, unapproved claims or private source links. No commercial outcomes or release status inferred from dependencies.
