# Decision log — Mini-shop (Task 3)

## 2026-12-24 — State library setup

- **Did:** Added Redux Toolkit and React Redux dependencies and scaffolded the configured application store and typed hooks.
- **Options considered:** Redux Toolkit vs Zustand; the library choice considered structure vs boilerplate, selective subscriptions, immutability, tooling/persistence, testing, and pairing with Task 4.
- **Decision & justification:** The student chose Redux Toolkit because they want to deepen their understanding of state management through a structured architecture and practical experience with actions, reducers, slices, selectors, and immutable updates, while preparing for RTK Query in Task 4.
- **Concepts explained:** Redux Toolkit provides the store and immutable reducer conventions; React Redux provides the Provider and typed hooks for components to subscribe selectively.
- **TODO:** Decide the store shape and implement the product/cart slice in a later Feature 3 step.

## 2026-12-25 — Products and cart state

- **Did:** Added separate Redux slices for products and cart, cart actions/selectors, product fetching, and the Mini-shop product/cart interface.
- **Options considered:** The cart could store full product objects or only IDs and quantities; products could share the cart slice or remain separate. The implementation also considered derived cart details and totals versus duplicated state.
- **Decision & justification:** The student chose separate Redux slices and cart entries containing only product IDs with quantities, avoiding duplicated product data and deriving item details and totals through selectors.
- **Concepts explained:** A cart item needs no copy of name or price because the product slice remains the source of truth; createSelector can derive details and totals; focused selectors let components subscribe only to the state they use.
- **TODO:** Add persistence, routing, theme Context, broader unit coverage, and Playwright journeys in later features.

## 2026-12-25 — Mini-shop layout

- **Did:** Designed the Mini-shop shell as a balanced product grid with a right-side cart column and added the layout stylesheet.
- **Options considered:** Two-column catalog/sidebar, header with cart drawer, or catalog-only with cart strip. Card density choices were compact, balanced, or large.
- **Decision & justification:** The student chose a two-column catalog and sidebar layout with balanced cards because it fits the task and keeps the cart visible while browsing.
- **Concepts explained:** A sticky desktop aside keeps the cart summary visible without changing Redux state; responsive CSS moves the cart below the catalog on smaller screens.
- **TODO:** Add navigation persistence and theme controls in their corresponding feature steps.
