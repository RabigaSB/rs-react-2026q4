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
