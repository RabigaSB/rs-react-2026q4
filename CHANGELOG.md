# Decision log — Mini-shop (Task 3)

## 2026-12-24 — State library setup

- **Did:** Added Redux Toolkit and React Redux dependencies and scaffolded the configured application store and typed hooks.
- **Options considered:** Redux Toolkit vs Zustand; the library choice considered structure vs boilerplate, selective subscriptions, immutability, tooling/persistence, testing, and pairing with Task 4.
- **Decision & justification:** The student chose Redux Toolkit because they want to deepen their understanding of state management through a structured architecture and practical experience with actions, reducers, slices, selectors, and immutable updates, while preparing for RTK Query in Task 4.
- **Concepts explained:** Redux Toolkit provides the store and immutable reducer conventions; React Redux provides the Provider and typed hooks for components to subscribe selectively.
- **TODO:** Decide the store shape and implement the product/cart slice in a later Feature 3 step.
