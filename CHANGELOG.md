# Decision log — Weather Dashboard (Task 1)

## 2026-12-11 — Weather card fetch and display

- **Did:** Added a `WeatherCard` that fetches weather for Astana, displays its temperature and weather description, and shows loading and error states. Added request cancellation in the effect cleanup.
- **Options considered:** For the card's city, use the current hardcoded location or wait for the search bar to provide a location. For effect cleanup, abort the request with `AbortController` or allow it to finish and ignore its result; consider how `useEffect` cleanup applies to an asynchronous fetch. Reading: `docs/hooks.md` → **Basic Hooks (`useEffect`)**.
- **Decision & justification:** Used Astana temporarily because the search bar is not implemented yet; the card will be updated after that component is ready. Chose `AbortController` because `WeatherCard` makes an asynchronous HTTP request using `fetch()`, and `AbortController` is the browser's built-in mechanism for cancelling that request.
- **Concepts explained:** Effect cleanup can cancel or prevent stale asynchronous work from updating component state.
- **TODO:** Connect the card to searched city and selected units.
- **Skills used:** /review
