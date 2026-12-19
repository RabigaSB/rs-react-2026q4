# Decision log — Character Catalog (Task 2)

## 2026-12-18 — Verifying project setup

- **Did:** Confirmed Feature 1 is already satisfied; made no implementation changes. `pnpm lint`, `pnpm format`, and `pnpm build` pass.
- **Options considered:** Keep the existing setup or identify a specific gap to adjust. Checked that the required tools are installed and wired through package scripts, configs, and Husky hooks; read Feature 1 in `docs/TASK.md` and the setup section in `README.md`.
- **Decision & justification:** Keep the existing setup. “Everything in the list in Feature 1 is setup. There's no need to change anything.”
- **Concepts explained:** Verified the toolchain configuration and build/lint/format checks.
- **TODO:** None.

## 2026-12-19 — Choosing the router

- **Did:** Selected TanStack Router for Feature 2; implementation is recorded below.
- **Options considered:** React Router or TanStack Router; for React Router, data or declarative mode. Weighed the required nested layout and `Outlet`, and fit with later URL-driven routes. Readings: `docs/README.md` router, mode, and nested layout entries; `docs/router.md`; TanStack Router documentation linked from `docs/TASK.md`.
- **Decision & justification:** TanStack Router — “Because there's more type safety.”
- **Concepts explained:** A nested route layout renders its child route at an outlet.
- **TODO:** Route-tree structure and initial child page were decided in the following entries.

## 2026-12-19 — Planning the route tree

- **Did:** Selected a file-based route structure with a shared parent layout and child content at its outlet; implementation is recorded below.
- **Options considered:** File-based routes or a code-defined route tree. Weighed route hierarchy clarity, inferred route types, and fit for the starter. Reading: TanStack Router route-tree and file-based routing documentation.
- **Decision & justification:** File-based routing. “The official TanStack documentation actually recommends file-based routing for most applications. File-based approach is good for my tiny application and it's flexible. It's scalable. Also, there's Automatic code splitting.”
- **Concepts explained:** A parent layout remains mounted while nested route content renders in its outlet.
- **TODO:** Initial child page content was decided in the following entry.

## 2026-12-19 — Selecting the initial route page

- **Did:** Chose the existing starter page as the index route content; it is now rendered by the index route.
- **Options considered:** Move the existing placeholder into an index route or create a separate minimal catalog landing page. Weighed limiting Feature 2 to its route skeleton against separating starter text from catalog UI. Readings: Feature 2 in `docs/TASK.md`; TanStack Router outlet and file-based routing documentation.
- **Decision & justification:** Move the existing starter page into the index route. The student said this preserves the starter page, avoids an unnecessary page, makes `/` render the initial page, and leaves room to replace it with the catalog later.
- **Concepts explained:** The index route is the default child page rendered at the root URL.
- **TODO:** Implemented in the following entry.

## 2026-12-19 — Implementing the nested route layout

- **Did:** Added TanStack Router with file-based routes, a shared root layout rendering `<Outlet />`, and an index route containing the existing starter page. Registered the router types and updated the smoke test for asynchronous route rendering.
- **Options considered:** React Router or TanStack Router; file-based or code-defined route tree; move the starter page to the index route or create a separate landing page. Weighed type safety, route hierarchy, and preserving the existing page. Readings: `docs/README.md`, `docs/router.md`, TanStack Router docs, and Feature 2 in `docs/TASK.md`.
- **Decision & justification:** TanStack Router for type safety; file-based routing because the student found it suitable for a small app and flexible/scalable, citing automatic code splitting as a benefit; move the placeholder to `/` to preserve it and avoid an unnecessary page.
- **Concepts explained:** The root route provides a shared layout; its outlet renders the matching child route, with the index route rendering at `/`.
- **TODO:** Feature 2 is complete. Continue with Feature 3 after deciding URL-synced list and pagination behavior.
