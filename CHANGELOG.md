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

- **Did:** Added TanStack Router with file-based routes and automatic code splitting, a shared root layout rendering `<Outlet />`, and an index route containing the existing starter page. Registered the router types and updated the smoke test for asynchronous route rendering.
- **Options considered:** React Router or TanStack Router; file-based or code-defined route tree; move the starter page to the index route or create a separate landing page. Weighed type safety, route hierarchy, and preserving the existing page. Readings: `docs/README.md`, `docs/router.md`, TanStack Router docs, and Feature 2 in `docs/TASK.md`.
- **Decision & justification:** TanStack Router for type safety; file-based routing because the student found it suitable for a small app and flexible/scalable, citing automatic code splitting as a benefit; move the placeholder to `/` to preserve it and avoid an unnecessary page.
- **Concepts explained:** The root route provides a shared layout; its outlet renders the matching child route, with the index route rendering at `/`.
- **TODO:** Feature 2 is complete. Feature 3 URL and data-source decisions are recorded below.

## 2026-12-19 — Choosing list URL and data source

- **Did:** Selected the URL representation for pagination and the paginated API; implementation is pending the data-flow plan.
- **Options considered:** Store page in a query parameter or a path segment; use the suggested Rick and Morty API or another key-free paginated API. Weighed page defaults, coexistence with search, shareable URLs, pagination metadata, filtering, and browser access. Readings: URL-schema row in `docs/README.md`, TanStack Router search-params guide, and API section in `docs/TASK.md` / Rick and Morty API docs.
- **Decision & justification:** Use a page query parameter because the student said it works naturally with TanStack Router search-param validation and makes filtered pages easier to share/bookmark. Use Rick and Morty because it is free, paginated, searchable/filterable, and provides page metadata.
- **Concepts explained:** URL query parameters can represent shareable list state; paginated API metadata indicates available pages.
- **TODO:** Fetching and component structure were decided in the following entry.

## 2026-12-19 — Planning list data flow

- **Did:** Selected route-loader fetching and a page container with separate list and pagination components.
- **Options considered:** Fetch in the TanStack route loader or in a page-level hook/component; keep all UI in one route component or delegate list and pagination to child components. Weighed URL-driven loading, loading/error handling, testability, separation of responsibilities, and reuse. Reading: TanStack Router data-loading guide.
- **Decision & justification:** Use the route loader for initial and page-dependent requests. Separate list and pagination because the student values single responsibilities, testability, reuse, and independent UI changes.
- **Concepts explained:** URL changes can drive loader requests; the page container passes loaded data to presentation components, and search changes should reset page to 1.
- **TODO:** Route path, search query key, and pagination-control style were decided in the following entry.

## 2026-12-19 — Finalizing list route and controls

- **Did:** Selected `/characters` for the list, `search` as the app-facing query key, and combined previous/next buttons with numbered page links.
- **Options considered:** Keep the list at `/` or add `/characters`; use `search` or API-aligned `name` in the URL; use previous/next, numbered links, or both. Weighed separation from About/404 routes, app-owned URL semantics, and both adjacent and direct page navigation. Readings: URL-schema section in `docs/TASK.md`, TanStack Router search-params guide, and Rick and Morty pagination docs.
- **Decision & justification:** Use `/characters` because the student wants separate paths for catalog, About, and not-found pages; use `search` because the app controls its URL structure; show both numbered links and previous/next because the student finds page counts and adjacent navigation useful.
- **Concepts explained:** The app-facing `search` key can be translated to the API's `name` query parameter; numbered navigation can use the API's page-count metadata.
- **TODO:** Search input scope was decided in the following entry.

## 2026-12-19 — Including search reset in Feature 3

- **Did:** Chose to include the search control and URL/filter behavior in this implementation slice so the page-reset requirement is demonstrable.
- **Options considered:** Include the search control and behavior now, or defer the control and page-reset behavior to Feature 5. Weighed keeping features separate against demonstrating Feature 3's reset requirement. Reading: Feature 3 and Feature 5 in `docs/TASK.md`.
- **Decision & justification:** Include search now because the task explicitly requires search changes to reset page to 1 and update the URL, which is easier to demonstrate with the control and filtering behavior present.
- **Concepts explained:** Feature requirements can cross boundaries; a working search control makes the pagination reset interaction observable.
- **TODO:** Search interaction, pending/error rendering, and network-mocking test approach were decided in the following entry.

## 2026-12-19 — Choosing search and request states

- **Did:** Selected submit-based search, TanStack route-level pending/error components, MSW for network tests, and a loading message/skeleton with an explicit error and Retry action.
- **Options considered:** Search on every keystroke or on form submission; route-level pending/error components or page-owned states; direct `fetch` stubs or MSW. Weighed request frequency, route-level consistency, dependency/setup cost, realistic network interception, and handler reuse. Readings: TanStack Router data-loading guide, Vitest mocking guide, and MSW documentation.
- **Decision & justification:** Submit search to avoid a request on every keystroke; keep loading/errors at the route level; use MSW for network-level, reusable realistic handlers and success/error/pagination coverage. Show loading text or skeletons and a clear error with Retry.
- **Concepts explained:** Route pending/error components let the router manage loader states; MSW intercepts requests at the network boundary.
- **TODO:** Search draft state was decided in the following entry.

## 2026-12-19 — Choosing search draft state

- **Did:** Selected a controlled search input with a local draft synchronized to committed URL search changes.
- **Options considered:** Controlled React draft state or an uncontrolled form read through `FormData`. Weighed predictable input behavior, Back/Forward synchronization, and duplicated state. Reading: React form/state material linked from the Hooks theory in `docs/TASK.md`.
- **Decision & justification:** Use a controlled input because the student said it provides predictable handling and synchronizes the committed query with URL navigation without duplicating URL state.
- **Concepts explained:** A draft value can remain local while the committed search query lives in the URL.
- **TODO:** Implemented in the following entry.

## 2026-12-19 — Implementing the paginated character list

- **Did:** Added a `/characters` route with validated/canonical `page` and `search` query parameters, a TanStack loader calling the Rick and Morty API, character list and combined numbered/Previous/Next pagination components, submit-based controlled search that resets to page 1, route-level loading/error UI with Retry, and MSW route tests.
- **Options considered:** Followed the selected choices: page query parameter, Rick and Morty API, route loader, page container with child list/pagination components, `/characters` path, app-owned `search` key mapped to API `name`, both pagination styles, search control included now and submitted rather than updated on every keystroke, route-level pending/error components, MSW, controlled draft state. The file-based router plugin now enables automatic code splitting as previously chosen. Readings are recorded in the preceding decision entries.
- **Decision & justification:** Implemented the student's recorded choices: query URLs support sharing; Rick and Morty provides key-free pagination/search metadata; loader data follows URL state; separate components support single responsibilities/reuse; search submits to avoid per-keystroke requests and resets page to 1; route-level status components keep states at the route; MSW provides reusable network-level mocks.
- **Concepts explained:** `loaderDeps` makes page/search URL state determine loader requests; the app's `search` parameter maps to API `name`; canonicalization ensures page 1 is explicit; route pending/error components handle request lifecycle; MSW intercepts API calls in tests.
- **TODO:** Feature 3 is complete. Search behavior is included; continue with Feature 4 details and nested outlet after its route/data decisions.

## 2026-12-20 — Covering search journeys in E2E

- **Did:** Added Playwright search journeys starting from page 1 and page 2. Both verify the URL and filtered result; the second also verifies the page resets to 1.
- **Options considered:** Test search from page 1, test search from page 2 including the reset-to-page-1 behavior, or cover both starting states separately. Weighed user-visible URL/filter behavior and overlap with the existing RTL integration test. Read the E2E scope entry in `docs/README.md` and Features 3, 5, and 9 in `docs/TASK.md`.
- **Decision & justification:** Both journeys as separate E2E tests. “RTL verifies component and integration logic; Playwright verifies complete browser journeys.”
- **Concepts explained:** E2E exercises the search form, router navigation, URL, and rendered results together in the browser.
- **TODO:** None.

## 2026-12-20 — Planning the About page

- **Did:** Added a top-level `/about` route with the student-provided title and bio and a link to the RS School React course. Added an About link in the shared root navigation and an RTL integration test for route access and page content.
- **Options considered:** Make About a sibling route or nest it under `/characters`; place the navigation link in the shared root layout or only on the catalog page. Weighed route hierarchy, whether the character list should remain visible, and navigation availability. Read Feature 6 in `docs/TASK.md` and TanStack file-based routing documentation.
- **Decision & justification:** Use a top-level `/about` sibling and shared-root navigation so users can access About from any page.
- **Concepts explained:** A top-level file-based route is rendered as a root-layout sibling rather than as content inside the character-list route.
- **TODO:** None.

## 2026-12-20 — Planning the 404 page

- **Did:** Added a root-level TanStack `notFoundComponent` with a clear 404 message and router link back to `/`. Added RTL and Playwright coverage for an unknown path and return navigation.
- **Options considered:** Configure the root not-found boundary or add a file-based catch-all route. Considered central unmatched-path handling versus introducing an additional route, plus the destination users should return to. Read Feature 7 in `docs/TASK.md` and the TanStack not-found guide.
- **Decision & justification:** Use a root `notFoundComponent` and link to `/` because it handles unmatched URLs centrally without adding an unnecessary catch-all route.
- **Concepts explained:** A router not-found component handles unmatched paths through router-level fallback behavior.
- **TODO:** None.

## 2026-12-21 — Verifying unit test coverage

- **Did:** Audited Feature 8 against the existing Vitest/RTL suite and coverage configuration; confirmed tests cover routing, pagination, details, and mocked network requests, with all thresholds passing. No test implementation changes were needed.
- **Options considered:** Extend the existing suite only if a stated Feature 8 behavior or threshold was missing. Reviewed Feature 8 in `docs/TASK.md`, `src/characters.test.tsx`, `vite.config.ts`, and the previously recorded MSW test strategy.
- **Decision & justification:** Retain the current suite because it already covers the required behaviors and exceeds the configured minimum coverage thresholds.
- **Concepts explained:** Coverage thresholds are enforced by the Vitest coverage command, and MSW intercepts API calls at the network boundary.
- **TODO:** None.

## 2026-12-19 — Implementing master-detail route structure

- **Did:** Moved the list route into `src/routes/characters/route.tsx`, added a dynamic `$id` child route, linked each character to its detail route, and rendered the parent list beside the child outlet. Added a close link and tests for selected and unselected layouts.
- **Options considered:** Dot-named child route beside the list or a `characters/` directory; preserve or reset page/search on detail navigation. Weighed route hierarchy clarity, grouping/scalability, and retaining list context. Read Feature 4 in `docs/TASK.md`, URL-schema guidance in `docs/README.md`, and TanStack file-routing/search-param docs.
- **Decision & justification:** Use the directory structure because it mirrors nested routing, groups related routes, and scales for character-related routes; preserve both `page` and `search` when opening/closing details to retain the current list context.
- **Concepts explained:** The generated route tree attaches `$id` beneath `/characters`; parent loader/list stays active while the outlet renders the selected child; no child route means no selected detail.
- **TODO:** This Feature 4-1 slice is complete. Detail data loading and presentation remain for the next slice.

## 2026-12-19 — Verifying browser history for details

- **Did:** Added a Playwright journey that opens a character detail and verifies browser Back/Forward, URL query preservation, and synchronized master-detail rendering.
- **Options considered:** Vitest integration coverage with TanStack memory history or Playwright coverage in a browser. Weighed route-state integration versus real browser-history behavior and Feature 8 versus Feature 9 test scope. Read the testing-strategy and E2E entries in `docs/README.md`, the existing Vitest and Playwright smoke tests, and Playwright navigation docs.
- **Decision & justification:** Use Playwright because the student wants to verify actual browser Back/Forward behavior, URL updates, and synchronization with the rendered master-detail view.
- **Concepts explained:** Browser history is distinct from merely asserting a router's in-memory location.
- **TODO:** None.

## 2026-12-20 — Loading character details

- **Did:** Added validated single-character fetching in the child route loader, loading and expanded detail views, distinct not-found/retryable-error UI, retry handling, and focused MSW tests for success, invalid/missing IDs, API failure, and switching IDs. Updated the Playwright history journey to mock and verify fetched detail data.
- **Options considered:** Fetch directly in the child loader or reuse parent list data with a fetch fallback; show focused or expanded character fields; distinguish API 404 from other errors or use one generic error panel. Weighed direct-route behavior, freshness/request duplication, readability/context, and user clarity/recovery. Read Feature 4 in `docs/TASK.md`, TanStack's data-loading guide, and the Rick and Morty single-character API docs.
- **Decision & justification:** Fetch in the child loader so it works even when the parent list hasn't loaded that character and keeps loading/errors/missing-character states predictable. Show gender, origin, and location in addition to the basic fields because this makes the panel useful and demonstrates real data. Treat missing characters as a distinct expected result, separate from retryable technical failures.
- **Concepts explained:** A route loader can use a dynamic path parameter to fetch data for a directly loaded detail URL; a 404 and a transient request failure represent different user states.
- **TODO:** None.

## 2026-12-20 — Testing direct detail navigation

- **Did:** Added a Playwright E2E test that opens a valid detail URL directly and verifies the selected character, detail fields, and preserved page/search query. Reused the API mock for both direct-entry and browser-history journeys.
- **Options considered:** Test direct detail loading in Vitest/RTL integration tests, Playwright E2E, or both. Weighed route-loader/component coverage against real browser/server entry behavior. Read Feature 8 and Feature 9 in `docs/TASK.md` and the testing-strategy and E2E entries in `docs/README.md`.
- **Decision & justification:** Playwright E2E — RTL integration tests are useful for verifying route loaders and component behavior, but they don't fully verify server entry behavior.
- **Concepts explained:** Direct browser entry exercises the deployed/server SPA fallback in addition to router state.
- **TODO:** None.

## 2026-12-19 — Planning the master-detail route hierarchy

- **Did:** Chose a directory-based `/characters` parent with a dynamic `$id` child; keep the list in the parent and render selected detail beside it through the outlet.
- **Options considered:** Add a dot-named child route beside the existing route or move the parent and children into a `characters/` directory. Weighed parent/child clarity, migration scope, and room for future character routes. Also chose whether detail navigation preserves page/search. Read Feature 4 in `docs/TASK.md`, the URL-schema map in `docs/README.md`, and TanStack file-routing/search-param guides.
- **Decision & justification:** Use a `characters/` directory because it mirrors the nested routing architecture, groups related routes, and can scale to more character-related routes. Preserve both `page` and `search` query parameters when opening or closing a detail to retain list context.
- **Concepts explained:** A dynamic child route uses its path parameter for the selected item while inheriting the parent route's search state.
- **TODO:** Implement the directory route structure, selection links, adjacent outlet, and no-selection/selected layout tests.

## 2026-12-21 — Completing E2E journey coverage

- **Did:** Added a Playwright pagination journey covering numbered links and Next/Previous, asserting URL page state and visible results. Extended the existing detail journey to exercise the Close details link before verifying browser Back/Forward.
- **Options considered:** Cover numbered pagination, Previous/Next, or both; test closing in a separate journey or extend the existing detail navigation journey. Weighed user-visible control coverage, URL synchronization, and duplicated setup. Read Feature 9 in `docs/TASK.md` and the E2E scope guidance in `docs/README.md`.
- **Decision & justification:** Test both pagination controls because this provides more complete coverage of the pagination feature and catches potential URL synchronization issues. Extend the existing detail journey to avoid unnecessary test duplication while verifying the complete master-detail interaction.
- **Concepts explained:** E2E checks user-visible journeys across controls, URL state, and rendered results; browser Back/Forward does not replace checking the explicit close control.
- **TODO:** None.

## 2026-12-21 — Adding characters links from the landing page

- **Did:** Added a `/characters` link to the root-page content and shared navigation. Both links provide the required `page` and `search` route parameters; added navigation tests for each entry point.
- **Options considered:** Add the link only in the root-page content, only in shared navigation, or in both places. Weighed landing-page guidance, availability across routes, and avoiding duplicate navigation. Read Features 2 and 6 in `docs/TASK.md`.
- **Decision & justification:** Add both links “so that it's easy to access.”
- **Concepts explained:** The shared root navigation remains visible across routes, while root-page content is shown only at `/`.
- **TODO:** None. `pnpm test -- src/characters.test.tsx`, `pnpm lint`, `pnpm format`, and `pnpm build` pass.

## 2026-12-22 — Choosing the app visual direction

- **Did:** Selected a whole-app styling scope and a bright, playful visual direction; styled the landing-page hero and shared header, with remaining route styling to follow.
- **Options considered:** Style only the landing page, the landing page plus shared header, or all routes; use a light minimal, bright playful, or dark cosmic direction. Weighed visual consistency, readability/contrast, and how much of the existing catalog UI should change. Read Technical Requirements in `docs/TASK.md` and inspected `src/routes/characters/characters.css`.
- **Decision & justification:** Style the whole app in a bright, playful direction because “it's trending.”
- **Concepts explained:** Shared/global CSS can establish consistent design tokens and components across separate routes.
- **TODO:** Style the shared header and remaining routes in later slices.

## 2026-12-22 — Planning the landing-page hero

- **Did:** Implemented the landing-page hero with one prominent “Explore the multiverse” button and the selected star-pattern background.
- **Options considered:** Start with shared design tokens/base styles, the shared header, the landing-page hero, or the character cards/list. Weighed reusable groundwork against the first visible improvement. Reviewed `src/routes/index.tsx`, `src/routes/__root.tsx`, and `src/routes/characters/characters.css`.
- **Decision & justification:** Start with the landing-page hero: “There should be one big button. Explore the multiverse. And some cute background.”
- **Concepts explained:** The landing route can have its own hero treatment while keeping the route and link behavior unchanged.
- **TODO:** None.

## 2026-12-22 — Choosing the landing-page pattern

- **Did:** Applied a repeating playful pattern with 50% transparency to the landing-page hero background.
- **Options considered:** A soft gradient with abstract blobs, a repeating playful pattern, or a pastel surface with decorative shapes. Weighed readability, responsiveness, and CSS maintenance. Read the plain-CSS requirement in `docs/TASK.md`.
- **Decision & justification:** Use a repeating pattern; “it should be half transparent.”
- **Concepts explained:** A decorative background layer can add texture while its transparency keeps the hero content legible.
- **TODO:** None.

## 2026-12-22 — Choosing the hero pattern motif

- **Did:** Implemented tiny stars in the landing-page's repeating, 50%-transparent background pattern.
- **Options considered:** Polka dots, tiny stars, or orbit/ring shapes. Weighed playful character against keeping the heading and CTA readable. Read the plain-CSS requirement in `docs/TASK.md`.
- **Decision & justification:** Use stars because “it fits with charecters.”
- **Concepts explained:** The decorative star pattern will be hidden from assistive technology while the heading and navigation link remain semantic.
- **TODO:** None. `pnpm test -- src/characters.test.tsx`, `pnpm lint`, `pnpm format`, and `pnpm build` pass.

## 2026-12-22 — Rendering the star pattern with CSS

- **Did:** Moved the decorative stars out of JSX into a CSS pseudo-element with a repeating SVG background.
- **Options considered:** Keep `aria-hidden` star elements in JSX or render the repeating pattern with CSS. Weighed whether the stars carry meaning, component clarity, and ease of styling. Reviewed `src/routes/index.tsx` and `src/routes/index.css`.
- **Decision & justification:** Render stars in CSS “because its style elements.”
- **Concepts explained:** A CSS pseudo-element can add decoration without adding non-semantic content to the component markup.
- **TODO:** None. `pnpm test -- src/characters.test.tsx`, `pnpm lint`, `pnpm format`, and `pnpm build` pass.

## 2026-12-22 — Planning the shared header style

- **Did:** Styled the shared header as a full-width white bar with bold gray links that darken on hover.
- **Options considered:** Use a full-width bar, a floating rounded navigation panel, or a compact flat header with colorful link buttons. Weighed consistency with the hero, visual prominence, readability, and narrow-screen behavior. Reviewed `src/routes/__root.tsx` and `src/routes/index.css`.
- **Decision & justification:** Use a white full-width bar with secondary-color links and a darker hover state because “there are two links with secondary color. on hover it's darker. background is white.”
- **Concepts explained:** The shared root header persists across routes, so its navigation styling applies site-wide.
- **TODO:** None.

## 2026-12-22 — Choosing the header link color

- **Did:** Applied bold gray text to the two header links, with a darker hover color and visible keyboard focus.
- **Options considered:** Reuse the hero's pink accent, reuse the CTA's purple, or define a new secondary shade. Weighed contrast against white, consistency with the hero, and navigation emphasis. Reviewed the colors in `src/routes/index.css`.
- **Decision & justification:** Use gray bold links because “it should not be attentive.”
- **Concepts explained:** A muted text color can lower visual emphasis while a darker hover state still signals interactivity.
- **TODO:** None. `pnpm test -- src/characters.test.tsx`, `pnpm lint`, `pnpm format`, and `pnpm build` pass.

## 2026-12-22 — Positioning character details as an overlay

- **Did:** Selected an absolute detail-panel overlay anchored to the catalog container.
- **Options considered:** Overlay the list, position an absolute side panel while reserving space, or fix the panel to the viewport. Weighed list visibility, Feature 4's beside-the-list requirement, and narrow-screen behavior. Reviewed `src/routes/characters/route.tsx`, `src/routes/characters/$id.tsx`, and Feature 4 in `docs/TASK.md`.
- **Decision & justification:** Use the absolute overlay because “it's more userflriendly.”
- **Concepts explained:** Absolute positioning anchors the detail panel to a positioned containing block and removes it from normal layout flow.
- **TODO:** None. Responsive sizing is included; route behavior remains unchanged.

## 2026-12-22 — Choosing character-page color accents

- **Did:** Selected pastel row/panel accents and colored controls, without adding status dots.
- **Options considered:** Add pastel row/panel accents and colored controls, use colored status dots only, or use both. Weighed status scanability against visual clutter and consistency with the existing palette. Reviewed `src/components/CharacterList.tsx` and `src/routes/characters/characters.css`.
- **Decision & justification:** Use pastel accents and controls because “there are too many elements.”
- **Concepts explained:** Color can establish hierarchy through surfaces and actions without adding extra decorative markers.
- **TODO:** None. `pnpm test -- src/characters.test.tsx`, `pnpm lint`, `pnpm format`, and `pnpm build` pass.

## 2026-12-22 — Mounting the router at the GitHub Pages base path

- **Did:** Set TanStack Router's `basepath` to `/rs-react-2026q4`; Vite's existing asset `base` is `/rs-react-2026q4/`.
- **Options considered:** Set the router basepath directly, or introduce a shared constant for both router and Vite. Weighed smaller changes against keeping the values synchronized if the repository path changes. Reviewed the TanStack Router `basepath` option and Vite's `base` option.
- **Decision & justification:** Set the router basepath directly because “it needs smaller changes.”
- **Concepts explained:** Vite's base prefixes built asset URLs; TanStack Router's basepath mounts route URLs at a subpath.
- **TODO:** None for base-path configuration. Nested-route reload fallback on GitHub Pages is separate.

## 2026-12-22 — Keeping local E2E URLs at the root

- **Did:** Configured a separate local E2E build mode with a root base path; the production build remains prefixed.
- **Options considered:** Prefix E2E paths and expectations with `/rs-react-2026q4`, or use a separate root-based E2E build while deployment keeps the repository prefix. Weighed matching the deployed URL against keeping local test URLs unchanged. Reviewed Feature 9 in `docs/TASK.md` and the Playwright resource in `docs/README.md`.
- **Decision & justification:** Keep E2E at the root because “it doesnt affect the url.”
- **Concepts explained:** A build mode can configure router paths and static asset paths independently for local E2E versus deployment.
- **TODO:** None. `pnpm test` (13 tests), `pnpm e2e` (7 tests), `pnpm lint`, `pnpm format`, and `pnpm build` pass; generated production assets use `/rs-react-2026q4/`.
