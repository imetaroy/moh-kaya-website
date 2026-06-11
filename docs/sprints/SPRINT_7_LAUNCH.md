# Sprint 7: Production Deploy, Domain Cutover & Go-Live

This document outlines the tasks, outcomes, and checklists for the production release and domain cutover phase.

---

## 1. Sprint Launch Tasks

### 1.1 Goal & Core Objective
- **Goal**: Deploy the storefront to the production domain, activate live payment processing, verify analytics, and perform sanity checks on the live site.

### 1.2 Task Checklist
- [ ] **Task 7.1**: Run build verification tests and merge the staging branch into the `main` branch.
- [ ] **Task 7.2**: Change Cloudflare DNS records to point `mohkaya.com` to the Cloudflare Pages target.
- [ ] **Task 7.3**: Replace Razorpay credentials with live API keys on WooCommerce backend settings.
- [ ] **Task 7.4**: Verify transaction notifications (order confirmation emails) are sent.
- [ ] **Task 7.5**: Verify Google Analytics, GSC, and Microsoft Clarity are recording events.
- [ ] **Task 7.6**: Run a live test purchase to verify the checkout process.

---

## 2. Sprint Key Results & Deliverables
- **Live Storefront**: Moh Kaya is live and accepting orders at `mohkaya.com`.
- **Live Payments**: Razorpay processes live transactions.
- **Active Analytics**: Dashboard shows live user sessions.

---

## 3. Governance

### Ownership
- **DNS Domain Cutover & Release Approval**: DevOps Engineer / Lead Architect
- **E-commerce Launch Verification**: Anokhi Dasgupta (Founder)

### Assumptions
- Live payment gateways approve the merchant account before launch.

### Risks & Mitigations
- **Risk**: A checkout error occurs during domain cutover, preventing purchases.
  - *Mitigation*: Run a test purchase using a live card immediately after DNS changes resolve to verify the payment flow.
