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
