# Software Testing Strategy & QA Plan

This document outlines the testing strategy, frameworks, and testing steps for the Moh Kaya storefront.

---

## 1. Testing Framework Structure
We implement a multi-tiered testing strategy to ensure site stability and performance.

```mermaid
graph TD
    A[Unit Tests: Vitest] -->|Test| Utils[Utilities & API Parsers]
    B[E2E Tests: Playwright] -->|Test| Checkout[Checkout Funnels & Cart Drawers]
    C[Accessibility: Axe Core] -->|Test| Elements[Colors & Text Contrast]
```

### 1.1 Unit Testing (Vitest)
- **Scope**: Testing utility functions, API parsers, formatting helpers, and SEO metadata generators.
- **Framework**: **Vitest** (a lightweight testing framework for Vite projects).

### 1.2 End-to-End (E2E) Testing (Playwright)
- **Scope**: Testing user flows, cart interactions, variant selections, and checkout forms.
- **Framework**: **Playwright**.
- **Critical Flow Test Case (Variant selector + Cart add)**:
  1. Load `/product/pandan-kaya`.
  2. Select the "Vegan" variant option.
  3. Verify the product details (price and SKU) update.
  4. Click "Add to Cart."
  5. Verify the cart drawer opens, listing the correct vegan product item.

### 1.3 Automated Accessibility Testing (Axe-Playwright)
- **Scope**: Auditing DOM elements for WCAG AA compliance.
- **Verification**: Run Axe audits during CI/CD checks to flag issues with color contrast, headings, or missing alt text.

---

## 2. Governance

### Ownership
- **Testing Architectures & Framework Configs**: Lead QA Engineer
- **Test Script Writing**: Web Developers

### Assumptions
- Test environments can access the WordPress REST API mock responses to run tests without database updates.

### Risks & Mitigations
- **Risk**: E2E tests take too long to run, slowing down development.
  - *Mitigation*: Run time-consuming Playwright tests *only* on pull requests targeting the `main` branch, keeping local pre-push checks limited to faster Vitest checks.
