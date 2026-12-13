# Decision log — Weather Dashboard (Task 1)

## 2026-12-11 — Weather card fetch and display

- **Did:** Added a `WeatherCard` that fetches weather for Astana, displays its temperature and weather description, and shows loading and error states. Added request cancellation in the effect cleanup.
- **Options considered:** For the card's city, use the current hardcoded location or wait for the search bar to provide a location. For effect cleanup, abort the request with `AbortController` or allow it to finish and ignore its result; consider how `useEffect` cleanup applies to an asynchronous fetch. Reading: `docs/hooks.md` → **Basic Hooks (`useEffect`)**.
- **Decision & justification:** Used Astana temporarily because the search bar is not implemented yet; the card will be updated after that component is ready. Chose `AbortController` because `WeatherCard` makes an asynchronous HTTP request using `fetch()`, and `AbortController` is the browser's built-in mechanism for cancelling that request.
- **Concepts explained:** Effect cleanup can cancel or prevent stale asynchronous work from updating component state.
- **TODO:** Connect the card to searched city and selected units.
- **Skills used:** /review

## 2026-12-11 — Styling approach

- **Did:** Chose a styling approach for the existing components; CSS changes are still to be implemented.
- **Options considered:** Plain CSS was chosen; other styling approaches were not discussed.
- **Decision & justification:** Use plain CSS because the design will be simple.
- **Concepts explained:** None.
- **TODO:** Implement styles for the existing components.
- **Skills used:** /explain

## 2026-12-11 — Custom-hook rationale

- **Did:** Recorded the reasoning for separating search and weather logic into custom hooks; the earlier custom-hook decision is now justified.
- **Options considered:** Keep state, effects, fetching, and interaction handling in the UI components, or extract reusable logic into custom hooks. Consider the project’s 50-line limit, component responsibilities, and maintainability. Reading: `docs/hooks.md` → **Custom Hooks**.
- **Decision & justification:** I added custom hooks mainly because of the 50-line limit. They separate logic from the UI, so components do not have to manage state, search cities, fetch data, handle interactions, and render everything together. React does not require custom hooks, but I find them useful when a component has many states and effects and I want it to focus on rendering.
- **Concepts explained:** Custom hooks are optional; they can group stateful logic and keep component rendering code focused.
- **TODO:** None for this decision.

## 2026-12-12 — CSS file organization

- **Did:** Chose where to keep component styles; styling itself is still to be implemented.
- **Options considered:** Keep each stylesheet beside its component, or centralize styles in a shared location. Consider ease of navigation, reuse of shared styles, and readability. `docs/TASK.md` → **Technical Requirements** describes decomposing the UI into components; it does not prescribe CSS file placement.
- **Decision & justification:** Keep styles beside components because it makes the project architecture easier to understand and feels more readable.
- **Concepts explained:** Component-adjacent styles make a component's files easy to find together; centralized styles can make shared rules easier to locate and reuse.
- **TODO:** Implement the styles for existing components.
- **Skills used:** /explain

## 2026-12-11 — City search and selected weather

- **Did:** Added city suggestions and a search flow with a metric/imperial selector. The selected city and units now flow into `WeatherCard`, which displays that city's temperature and weather description. Extracted search and weather fetching logic into hooks; both geocoding and weather requests use effect cleanup.
- **Options considered:** The earlier plan was to connect `WeatherCard` to the selected city after implementing search. The commit uses props to pass the selected city's coordinates, name, and units. For the custom-hook boundary, the options, criteria, and reading were not discussed.
- **Decision & justification:** Connected the card to search because, as the student explained, it should be updated after the search bar is implemented. Unresolved (not student's call): custom hooks were added, but the student was not asked to choose which logic to extract or explain why.
- **Concepts explained:** `useEffect` cleanup can cancel an in-flight request when its inputs change or its component unmounts. The request key prevents weather for an earlier city or unit selection from being shown as the current result while the next request loads.
- **TODO:** Decide and log the custom-hook boundary with options, criteria, and the relevant `docs/hooks.md` → **Custom Hooks** reading. The previous TODO to connect the card to searched city and units is addressed by this commit.
- **Skills used:** /review, /defend

## 2026-12-12 — Saved-location state tool

- **Did:** Chose the state tool for the saved locations collection and each item's fetch lifecycle; implementation is not started yet.
- **Options considered:** `useState` or `useReducer`. Consider how add, remove, and refetch updates stay consistent, how each item's `idle → loading → success/error` status is represented, and how update logic can be unit-tested. Reading: `docs/hooks.md` → **Basic Hooks (`useState`)** and **Advanced Hooks (`useReducer`)**.
- **Decision & justification:** I choose `useReducer` because adding, removing, and updating saved locations can happen through one reducer instead of separate state setter operations. It should make updates more predictable, keep actions in one place, and make testing easier because the reducer is separate from React and fetching logic. It will also be easier to add other states in the future than to pass logic through different handlers.
- **Concepts explained:** Each saved location needs an independent fetch status so fetching one city does not change another city's state.
- **TODO:** Plan the reducer actions, the fetch-effect flow, and how saved locations will be added and removed before implementation.

## 2026-12-12 — Saved-location refetch effect placement

- **Did:** Chose where the per-location refetch effect will live; implementation is not started yet.
- **Options considered:** Give each saved-location item its own effect, or manage requests in one collection-level effect. Consider request independence, cleanup when an item is removed, and maintainability. Reading: `docs/hooks.md` → **Basic Hooks (`useEffect`)**.
- **Decision & justification:** I think managing all saved-location requests in one place is logically correct and easier to maintain in the future.
- **Concepts explained:** The request lifecycle needs to remain independent per item, and effect cleanup must handle requests that outlive their location or component.
- **TODO:** Plan the reducer actions and how the collection-level effect starts and records each request before implementation.

## 2026-12-12 — Saved-location data ownership and actions

- **Did:** Planned how the current weather result reaches the saved-location collection and described Add, Remove, and Refresh behavior.
- **Options considered:** Keep the weather fetch result in `WeatherCard` and pass it to the parent with a callback, or move ownership of the current result higher in the component tree. Consider which component coordinates the collection, where the data is needed, and whether the same weather data would be duplicated. Reading: `docs/TASK.md` → **Feature 4** and `docs/hooks.md` → **Basic Hooks (`useState`)**.
- **Decision & justification:** Move ownership of the current weather result higher in the component tree. The parent coordinates saved locations, so it should own the data needed to add one. This gives a single source of truth and avoids unnecessary duplication of weather data between components.
- **Concepts explained:** Add creates a location with a unique ID and the required city, coordinate, units, and weather fields; its initial status is `success` when weather is available or `idle` when it is not. Remove deletes the selected location and prevents a pending request from updating it. Refresh changes only the selected location through `loading` to `success` or `error`.
- **TODO:** Choose how to generate unique IDs; implement the pure reducer before wiring in fetch effects.

## 2026-12-12 — Saved-location duplicate rule

- **Did:** Chose how Add handles a location that is already saved.
- **Options considered:** Allow duplicates, prevent duplicates by coordinates, or prevent duplicates only when both coordinates and units match. Consider whether the list represents places or place-and-unit combinations. Reading: `docs/TASK.md` → **Feature 4**.
- **Decision & justification:** Prevent duplicates only when both coordinates and units match. The list represents place-and-unit combinations: the same coordinates with different units are useful separate preferences, while repeating the same coordinates and units is unnecessary. On Add, check latitude, longitude, and units before creating a new item.
- **Concepts explained:** The duplicate rule is based on the combination of coordinates and units, while each saved item still has its own unique ID.
- **TODO:** Choose how to generate unique IDs; implement the pure reducer before wiring in fetch effects.

## 2026-12-12 — Saved-location ID generation

- **Did:** Chose how IDs will be created for newly added saved locations.
- **Options considered:** Generate a random ID before dispatching the add action, or derive an ID from the saved location fields. Consider uniqueness for different unit choices, reducer purity, and persistence stability. Reading: `docs/hooks.md` → **Advanced Hooks (`useReducer`)** and `docs/TASK.md` → **Feature 4**.
- **Decision & justification:** Generate a random ID before dispatching the Add action using `crypto.randomUUID()`. This gives each saved item a unique ID, including when the same location is saved with different units; generating it outside the reducer keeps the reducer pure; saving it in localStorage keeps it stable after reload.
- **Concepts explained:** Keep non-deterministic ID generation outside a pure reducer and pass the resulting ID in the action.
- **TODO:** Implement the pure reducer before wiring in fetch effects.

## 2026-12-12 — Reducer tests deferred

- **Did:** Deferred writing reducer tests while the saved-location reducer is still being developed.
- **Options considered:** Add reducer tests with the current reducer slice or defer them until later. The full testing strategy remains open. Reading: `docs/TASK.md` → **Feature 8** and `docs/README.md` → **Testing strategy**.
- **Decision & justification:** Deferred by student — “I'll do it later.” Revisit after the reducer implementation is complete; reducer tests remain required by the task.
- **Concepts explained:** None.
- **TODO:** Add reducer tests and choose the broader test strategy after the reducer behavior is established.
- **Skills used:** /review

## 2026-12-12 — Preserve cached weather during refresh

- **Did:** Chose how a saved location's cached weather behaves during and after a refetch; reducer update is not implemented yet.
- **Options considered:** Preserve cached weather during loading and errors, or clear it when a refresh starts. Consider what data remains available while a request is pending or fails. Reading: `docs/TASK.md` → **Feature 4**.
- **Decision & justification:** Keep cached weather when a saved location is refreshed. During loading, the previous weather remains visible. If refreshing fails, the previous weather is preserved and an error is stored. When refreshing succeeds, the cached weather is replaced with the latest data.
- **Concepts explained:** A saved location can hold both its last successful weather result and the status/error from a later refresh.
- **TODO:** Update the reducer to preserve cached weather for status-only/loading/error actions and replace it on successful refresh.
- **Skills used:** /review

## 2026-12-12 — Outcome-specific reducer actions

- **Did:** Chose to represent saved-location fetch outcomes with separate reducer action types; implementation is not updated yet.
- **Options considered:** Keep a generic status action with optional weather/error fields, or split actions by outcome so payload requirements follow the outcome. Consider type safety, reducer clarity, and testability. Reading: `docs/TASK.md` → **Feature 4** and `docs/hooks.md` → **Advanced Hooks (`useReducer`)**.
- **Decision & justification:** I choose to split the actions by outcome because it improves type safety. It ensures that a successful update always includes weather data and an error update includes an error message. It also makes the reducer easier to understand and test.
- **Concepts explained:** Action types can require different payloads for different state transitions.
- **TODO:** Update the action union and reducer for loading, success, and error outcomes; then review the change.

## 2026-12-12 — Saved-location reducer implementation

- **Did:** Added the `SavedLocation` and reducer action types, plus a pure reducer for adding and removing locations, rejecting duplicates by coordinates and units, setting idle/loading status, recording fetch errors, and replacing cached weather after successful fetches. The reducer preserves cached weather during loading and errors.
- **Options considered:** Applied the previously recorded choices: `useReducer` for collection updates, a collection-level refetch effect, parent-owned current weather, duplicates prevented only when coordinates and units both match, IDs generated before dispatch, cached weather preserved during loading/errors, and outcome-specific fetch actions.
- **Decision & justification:** Implemented the choices recorded in the preceding saved-location decision entries. The student chose a reducer because it centralizes predictable updates and is easier to test; split outcome actions for type safety and clarity; and preserve cached weather during loading/errors, replacing it on success.
- **Concepts explained:** Reducers apply pure state transitions; action payloads can require data appropriate to each outcome.
- **TODO:** Integrate the reducer with the app and collection-level fetch effects. Add reducer tests later, as deferred by the student.
- **Skills used:** /review

## 2026-12-13 — Complete saved-locations Feature 4 integration

- **Did:** Added the current weather result to the saved-locations collection with coordinate-and-units duplicate checks, connected Add and Remove actions, and completed per-item Refresh fetching with abort cleanup and cached weather preservation. Added focused reducer tests for add, duplicate, loading/error, and success transitions.
- **Options considered:** Applied the already-recorded choices for `useReducer`, outcome-specific actions, random UUIDs, duplicate handling, cached weather, and per-item refetch behavior.
- **Decision & justification:** Integrated the implementation according to the student's preceding decisions. Saved items use the fixed `SavedLocation` shape, with the weather cache stored as `tempC`, and the Add button is disabled when the selected place-and-units combination is already saved.
- **Concepts explained:** A per-item refresh effect can abort its own `fetch()` on refresh or unmount, and an initial-status ref tracks whether a newly saved idle item needs its first fetch without immediately refetching an item that already has cached weather.
- **TODO:** Add and log the broader testing strategy and persistence custom-hook decision before implementing Features 5 and 8.
- **Skills used:** /review

**2026-12-13 — Note:** The saved-locations integration entry in `CHANGELOG.md` was added directly by the student (not through the AI-maintained record).

## 2026-12-13 — Celsius cache and fetch timestamp

- **Did:** Recorded the handling needed to keep the required `tempC` cache accurate for imperial searches and to define when `fetchedAt` is captured.
- **Options considered:** For cache data, normalize the selected-unit search result when saving or fetch metric cache data and convert for imperial display; for `fetchedAt`, use response receipt or the API observation time. Consider the fixed `tempC` shape and what “Last updated” should communicate. Reading: `docs/TASK.md` → **Feature 4**.
- **Decision & justification:** Declined — chose metric cache data with conversion at Add and imperial display, and response-received timestamps, but provided no reason. Justification still owed.
- **Concepts explained:** `tempC` remains Celsius regardless of the location's display units; the response-received time is distinct from when the user clicks Add.
- **TODO:** Implement the selected handling; justification remains owed.

## 2026-12-13 — Integrate Feature 4 with collection-level refetch

- **Did:** Connected reducer state to Add and Remove; normalized imperial search temperatures into the required Celsius cache; preserved the search response time on Add; converted cached Celsius values for imperial display; and moved saved-location refresh requests into a collection-level effect with abort handling for removed items and unmounts.
- **Options considered:** Followed the logged choices for `useReducer`, parent-owned search weather, coordinate-and-units duplicate prevention, pre-dispatch UUID generation, cached-weather preservation, outcome-specific reducer actions, and collection-level effects.
- **Decision & justification:** Implemented the recorded decisions. The previously selected cache/timestamp handling has no justification recorded; it remains owed.
- **Concepts explained:** A cached temperature's storage unit is independent of its display unit; the list effect observes loading statuses and starts at most one active request per saved ID.
- **TODO:** Testing strategy remains open; reducer tests already exist, but add focused behavior tests after choosing the broader strategy. Feature 5 persistence is separate.
- **Skills used:** /review

**2026-12-13 — Note:** The Celsius cache/timestamp and collection-level refetch entries were added directly by the student (not through the AI-maintained record).

## 2026-12-13 — Feature 5 persistence hook design

- **Did:** Chose the custom-hook boundary and storage-failure behavior for saved-location persistence; implementation is next.
- **Options considered:** Let the hook expose storage read/write operations while the app owns reducer initialization and persistence, or let the hook own reducer initialization and persistence and return state/dispatch. For storage failures, show a non-blocking warning and continue in memory, or show a blocking error. Consider reducer ownership, reusability, error visibility, and continued access to saved locations. Reading: `docs/TASK.md` → **Feature 5** and `docs/hooks.md` → **Custom Hooks**.
- **Decision & justification:** Use a persistent reducer hook because “This keeps App simpler and puts the storage logic in one place.” Show a warning on localStorage failure while allowing in-memory use because “Users can continue using saved locations during the current session, but their changes might be lost after reloading the page.”
- **Concepts explained:** The custom hook can initialize reducer state from validated storage and synchronize later reducer updates; persistence errors must be visible while leaving in-memory state usable.
- **TODO:** Implement `useLocalStorage`, storage validation, and the warning UI. The broader testing strategy is still open.

## 2026-12-13 — Implement Feature 5 persistence

- **Did:** Added a generic `useLocalStorage` hook that initializes reducer state from validated localStorage data and persists each reducer dispatch. Invalid or unavailable storage produces a visible warning while the reducer keeps the session usable in memory.
- **Options considered:** Applied the preceding decision to let the hook own reducer initialization/persistence and to show non-blocking warnings for storage failures.
- **Decision & justification:** Implemented the student's recorded choices: the hook keeps App simpler and centralizes storage logic, while warnings preserve access during the current session.
- **Concepts explained:** Stored JSON is parsed as `unknown` and validated before use; storage read/write errors are surfaced separately from the in-memory reducer state.
- **TODO:** Add custom-hook behavior tests after the broader testing strategy is decided.
- **Skills used:** /review

**2026-12-13 — Note:** The Feature 5 design and implementation entries were added directly by the student (not through the AI-maintained record).

## 2026-12-13 — Refactor lint-warning functions

- **Did:** Chose how to split the functions exceeding Oxlint's 50-line limit; implementation is next.
- **Options considered:** For the reducer, extract pure case helpers or split into action reducers; for App, extract the dashboard view or stateful logic; for the locations list, extract item markup or the collection-level request effect; for tests, split into focused describe groups or extract shared setup. Consider purity/testability, component responsibilities, preserving collection-level requests, and test readability. Reading: `docs/hooks.md` → `useReducer` and **Custom Hooks**; `docs/README.md` → Testing strategy.
- **Decision & justification:** Extract reducer case helpers because “reducer has only a few actions, so keeping one switch and extracting helpers only when needed avoids unnecessary complexity.” Extract App state/handlers into a custom hook because the existing display components already separate the UI. Extract the collection request effect into a custom hook; justification still owed. Split reducer tests into focused describe groups because “it's easier to read.”
- **Concepts explained:** Pure reducer helpers keep action transitions testable; a custom hook can group stateful dashboard or collection-request logic without changing rendered behavior.
- **TODO:** Apply the selected refactors; the reason for extracting the collection request hook remains owed.

## 2026-12-13 — Resolve Oxlint function-length warnings

- **Did:** Extracted pure reducer helpers, moved dashboard state and handlers into `useDashboard`, moved collection request orchestration into `useSavedLocationRequests`, and split reducer tests into focused describe groups with a shared fixture. Existing test behaviors and assertions were retained.
- **Options considered:** Applied the preceding refactor choices without changing runtime behavior or the collection-level request design.
- **Decision & justification:** Implemented the selected refactors; the request-hook rationale remains owed as recorded above.
- **Concepts explained:** Small pure helpers keep reducer transitions isolated; custom hooks can group stateful logic while components focus on composition; describe groups organize tests without changing their assertions.
- **TODO:** None for these lint warnings.

## 2026-12-13 — Choose Feature 8 test scope

- **Did:** Chose the test scope and hook-testing approach; implementation is not started yet.
- **Options considered:** Test integrated App flows, focused component behavior, or a mix; test hooks directly with `renderHook`, through a rendered component, or with a mix of direct hook tests and UI integration tests. Consider user-visible behavior versus implementation details and which logic needs isolated tests. Reading: `docs/README.md` → Testing strategy and `docs/TASK.md` → Feature 8.
- **Decision & justification:** Test key user flows through RTL and `userEvent`, while testing hooks and reducers separately to check their logic in isolation.
- **Concepts explained:** App-level tests exercise integrated user behavior; direct hook tests can focus on persistence and state behavior independently.
- **TODO:** Select how external API calls will be mocked before writing tests.

## 2026-12-13 — Choose MSW for API mocks

- **Did:** Chose the external-call mocking boundary for Feature 8; implementation is not started yet.
- **Options considered:** Use Vitest module mocks or MSW request handlers. Consider whether tests should mock service functions or intercept HTTP requests, and whether request details should be exercised. Reading: `docs/README.md` → Testing strategy and `docs/TASK.md` → Feature 8.
- **Decision & justification:** Use MSW because both geocoding and weather data come from external APIs; request handlers can mock both endpoints and keep tests independent of the network.
- **Concepts explained:** MSW intercepts requests at the network boundary, allowing application code to use its normal service functions without contacting real APIs.
- **TODO:** Add MSW handlers and focused component, hook, reducer, and API behavior tests; meet Feature 8 coverage thresholds.

## 2026-12-13 — Implement Feature 8 tests

- **Did:** Added MSW handlers for geocoding and weather requests; added App user-flow tests, direct persistence/request-hook tests, saved-location validation tests, and retained reducer unit tests. Test support files are excluded from application coverage. All external requests fail the test if left without a handler.
- **Options considered:** Applied the selected App-flow + mixed hook test strategy and MSW request interception.
- **Decision & justification:** Test key user flows through RTL and `userEvent`, while testing hooks and reducers separately to check their logic in isolation. Use MSW because both geocoding and weather data come from external APIs; request handlers mock both endpoints and keep tests independent of the network.
- **Concepts explained:** MSW intercepts HTTP requests while application services run normally; RTL assertions focus on user-observable behavior; direct hook tests isolate storage and request lifecycle behavior.
- **TODO:** None. Coverage: 95.04% statements, 82.68% branches, 100% functions, and 98.3% lines.
- **Skills used:** /review

## 2026-12-13 — Verify removed-location late responses

- **Did:** Updated the cancellation test to wait until the delayed MSW handler is ready to return its response before asserting that removing the location prevented any reducer dispatch.
- **Options considered:** Check for no dispatch before the delayed request finishes, or synchronize the assertion with the mock response becoming ready.
- **Decision & justification:** Wait for the delayed response-ready signal so the test verifies the late-response case instead of passing before the request completes.
- **Concepts explained:** An asynchronous cancellation test must observe the request after its delayed completion point to prove stale results are ignored.
- **TODO:** None.

## 2026-12-13 — Improve weather API error wording

- **Did:** Chose the user-facing wording policy for non-successful weather API responses; implementation is next.
- **Options considered:** Use one friendly message, map common status codes to distinct friendly messages, or use friendly wording that retains the HTTP status. Consider clarity, retry guidance, technical detail exposure, and consistency between search weather and saved-location refresh. Reading: `docs/TASK.md` → **Feature 3** and **Feature 4**.
- **Decision & justification:** Use friendly wording with the status — “User needs to know the error code.”
- **Concepts explained:** The raw HTTP error string is surfaced to the UI through the weather hook and saved-location request handling.
- **TODO:** Replace the raw API error phrase while retaining its HTTP status and verify the UI displays it clearly.

## 2026-12-13 — Display friendly weather API errors

- **Did:** Changed non-2xx weather responses to show “We couldn't load weather data (HTTP <status>). Please try again.” Updated App and saved-refresh assertions for the consistent message.
- **Options considered:** Applied the preceding choice to retain the HTTP status in clearer user-facing wording.
- **Decision & justification:** Kept the status visible because the user needs to know the error code.
- **Concepts explained:** The same service error message flows through both the search weather hook and saved-location refresh.
- **TODO:** None.

**2026-12-13 — Note:** Preserved the existing notes identifying direct student edits to prior Feature 8 and cancellation-test records.

## 2026-12-13 — Choose Error Boundary behavior

- **Did:** Chose the Error Boundary scope, fallback recovery, logging/display behavior, and test trigger; implementation is next.
- **Options considered:** Wrap the whole dashboard or only dashboard content; offer boundary reset/retry or page reload; log error and component stack with a generic fallback or also display the thrown message. Consider subtree availability, recovery without reload, and technical detail exposure. Reading: `docs/README.md` → Error Boundary (React link) and `docs/TASK.md` → **Feature 7**.
- **Decision & justification:** Keep heading and test control outside a boundary around dashboard content; use a retry that resets the boundary; log the error and component stack but show a generic fallback; have the button reveal a dedicated throwing child. “I beliieve my choices keep the dashboard usable by isolating errors in the weather search list, allowing users to retry without reloading the page, and showing a friendly fallback. At the same time, logging the error and component stack gives developers enough information to find and fix the problem.”
- **Concepts explained:** Error Boundaries catch errors thrown while descendants render, not exceptions thrown directly from event handlers; a trigger button must reveal a descendant that throws during render.
- **TODO:** Implement the boundary, retry behavior, test trigger, and focused UI tests.

## 2026-12-13 — Implement Feature 7 Error Boundary

- **Did:** Added a class Error Boundary around the dashboard content, with a generic fallback, retry/reset action, and `console.error` logging of the error and component stack. Added a test button outside the boundary that reveals a child which throws during render.
- **Options considered:** Applied the preceding choices for boundary scope, fallback recovery, error visibility/logging, and test-trigger behavior.
- **Decision & justification:** Implemented the selected design to keep the heading and trigger available, allow retry without a page reload, show a friendly fallback, and preserve developer diagnostics in the console.
- **Concepts explained:** A render-time error from a descendant is caught by the boundary; resetting the boundary alone would immediately rethrow while the trigger remained active, so retry also resets the trigger state.
- **TODO:** None.

## 2026-12-13 — Normalize raw network errors

- **Did:** Chose the fallback policy for browser/network failures before updating the shared error helper.
- **Options considered:** Use one friendly network-failure message across all operations, or allow callers to provide operation-specific fallback wording. Consider consistency and how specifically recovery guidance should match the failed operation. Reading: `docs/TASK.md` → **Feature 3**.
- **Decision & justification:** Use a shared message — “it's easier to implement i guess.”
- **Concepts explained:** Fetch network failures commonly reject with a `TypeError`; application-generated messages can remain intact while browser-generated messages are normalized.
- **TODO:** Apply the shared message through the helper in search, weather, and saved-location requests, while preserving friendly HTTP-status errors; add focused tests.

## 2026-12-13 — Normalize browser network errors

- **Did:** Updated `getErrorMessage` to replace fetch `TypeError`s with a shared actionable message and unknown rejections with a friendly fallback, while preserving application-generated messages such as HTTP-status errors. Applied it to city search, weather search, and saved-location refresh.
- **Options considered:** Applied the selected shared fallback policy.
- **Decision & justification:** Used one shared message for network failures because “it's easier to implement i guess.”
- **Concepts explained:** Browser fetch failures commonly use `TypeError`; service-generated `Error` messages can retain useful details such as HTTP status codes.
- **TODO:** None.
- **Skills used:** /review

## 2026-12-13 — Choose dashboard visual style

- **Did:** Chose the dashboard palette and page layout before styling.
- **Options considered:** Light sky, dark night, or warm minimal palette; centered single-column or responsive split layout. Consider contrast, hierarchy, readability, and mobile adaptation. Reading: `docs/TASK.md` → **Feature 2**.
- **Decision & justification:** Use a warm minimal palette and centered column — “The dashboard will be more attractive that way.”
- **Concepts explained:** Component-adjacent styles keep each component's visual rules near its markup; shared colors and spacing can remain in the global stylesheet.
- **TODO:** Apply the selected visual treatment to shared layout and existing component styles.

## 2026-12-13 — Apply warm minimal dashboard styling

- **Did:** Added a warm neutral palette, centered responsive column, surfaced cards, styled search/results/saved locations and states, and visible keyboard focus treatments. Kept component-specific rules in their adjacent stylesheets.
- **Options considered:** Applied the selected warm minimal visual style and centered-column layout using the existing plain-CSS organization.
- **Decision & justification:** Used the warm minimal palette and centered layout because “The dashboard will be more attractive that way.”
- **Concepts explained:** Shared CSS custom properties keep colors and surfaces consistent; a narrow centered column can remain usable on small screens by adjusting spacing and saved-item actions.
- **TODO:** None.

**2026-12-13 — Note:** The dashboard style decision entry includes a `/review` skills-used record not authored in this implementation session; it was retained.
