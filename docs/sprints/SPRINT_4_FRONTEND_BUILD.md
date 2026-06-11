# Sprint 4: Astro Frontend, Styling & E-commerce Funnel

This document outlines the tasks, outcomes, and checklists for the frontend development phase.

---

## 1. Sprint Frontend Tasks

### 1.1 Goal & Core Objective
- **Goal**: Construct the storefront layout using Astro, implement Tailwind styling, develop the product pages, and build the interactive cart and checkout funnel.

### 1.2 Task Checklist
- [ ] **Task 4.1**: Create base templates (Header, Footer, MainLayout) with custom Google Fonts integrated.
- [ ] **Task 4.2**: Design the Homepage layout following brand editorial guidelines.
- [ ] **Task 4.3**: Develop the Shop landing page, displaying product grids with variant information.
- [ ] **Task 4.4**: Build the Product Detail Page (PDP) with variant selector toggles.
- [ ] **Task 4.5**: Implement the reactive slide-out cart drawer, storing cart items in `localStorage`.
- [ ] **Task 4.6**: Integrate the checkout page with WooCommerce REST API order endpoints and Razorpay modal triggers.

---

## 2. Sprint Key Results & Deliverables
- **Storefront Build**: Working Astro frontend connected to the WordPress backend.
- **Purchase Funnel Verification**: Customers can add items to the cart, choose variants, fill in details, and trigger the checkout payment window.

---

## 3. Governance

### Ownership
- **Frontend Architecture & Integrations**: Senior Astro Engineer
- **Responsive Layout & Design QA**: UX/UI Designer

### Assumptions
- Backend API endpoints are stable and return product details.

### Risks & Mitigations
- **Risk**: Checkout processes fail due to CORS issues between the front and backend domains.
  - *Mitigation*: Ensure backend `.htaccess` files permit incoming request headers from the frontend domain.
