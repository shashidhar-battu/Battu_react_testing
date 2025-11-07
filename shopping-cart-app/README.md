# Battu React Testing
This repository contains my Web Engineering testing assignment using React + Vitest.

---

## Testing Strategy and What I Learned

For this assignment, I configured Vitest with a jsdom environment and React Testing Library to test a Vite + React + TypeScript shopping cart application. I created a dedicated setup file to register `@testing-library/jest-dom` matchers and automatically clean up the DOM between tests. For the utility functions in `src/utils/cartUtils.ts`, I wrote unit tests that cover item totals, cart subtotal, tiered discounts (5% and 10%), tax calculation, final totals with proper rounding, currency formatting, and quantity validation. I included edge and boundary values such as 0, 49.99, 50, 100, and larger amounts, and used different assertion types like `toBe`, `toEqual`, and `toBeCloseTo` to handle both exact and floating-point comparisons.

For the `ShoppingCart` component tests in `src/components/ShoppingCart.test.tsx`, I used `@testing-library/react` with `user-event` to simulate real user behavior instead of testing implementation details. The tests verify adding valid items, preventing invalid input, updating quantities, removing items, clearing the cart, and confirming that the displayed subtotal, discount, tax, and total follow the same business rules as the utilities. I organized tests with clear `describe` blocks and "should" style names to document expected behavior. Through this process, I learned how meaningful tests and coverage work together: not just reaching over 80% coverage (which I exceeded), but ensuring that core logic and user flows are actually protected against regressions.
