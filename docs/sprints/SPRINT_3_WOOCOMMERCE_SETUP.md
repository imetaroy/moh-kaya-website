# Sprint 3: WooCommerce Configuration, Tax Rates & Payments

This document outlines the tasks, outcomes, and checklists for the WooCommerce e-commerce setup phase.

---

## 1. Sprint WooCommerce Setup Tasks

### 1.1 Goal & Core Objective
- **Goal**: Configure the WooCommerce store on the backend domain, register the five core products with variant types, configure shipping zones, and set up the Razorpay payment gateway.

### 1.2 Task Checklist
- [ ] **Task 3.1**: Enable WooCommerce on `cms.mohkaya.com`.
- [ ] **Task 3.2**: Configure the five product listings: Caramel, Pandan, Cardamom, Mango, and Saffron Kaya.
- [ ] **Task 3.3**: Configure variant attributes: `Classic` vs. `Vegan`.
- [ ] **Task 3.4**: Set up shipping rules (Local flat-rate Bengaluru vs. National air rates).
- [ ] **Task 3.5**: Set up Indian GST rates (18% GST with CGST/SGST/IGST breakdown).
- [ ] **Task 3.6**: Install the Razorpay WooCommerce plugin and configure API credentials in test mode.

---

## 2. Sprint Key Results & Deliverables
- **WooCommerce Store Configuration**: Catalog populated with 5 variable products and SKUs.
- **Payment Sandbox Integration**: Verified checkout redirection using Razorpay Sandbox keys.

---

## 3. Governance

### Ownership
- **WooCommerce & Payment Settings**: Senior WooCommerce Developer
- **Merchant Account Setup**: Anokhi Dasgupta (Founder)

### Assumptions
- Razorpay verification documents are submitted and approved early in this sprint.

### Risks & Mitigations
- **Risk**: Delays in payment gateway merchant approval delay the checkout launch.
  - *Mitigation*: Complete testing using Razorpay Sandbox mode, switching to live credentials as soon as the account is approved.
