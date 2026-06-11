# Conversion Funnel & Checkout Optimization

This document outlines the conversion funnel stages, drop-off measurement metrics, and conversion rate optimization (CRO) strategies for Moh Kaya.

---

## 1. Storefront Conversion Funnel Stages

```mermaid
kanban
%% Type: mermaid
  1. Discovery
    - Organic Search Recipe
    - Social Media Post
    - Press / Journal Articles
  2. Consideration
    - Product Page View
    - Variant Selection Classic/Vegan
    - Recipe Pairing Links
  3. Action
    - Add to Cart
    - Drawer Cart Open
    - Shipping Estimation Checked
  4. Conversion
    - Checkout Details Complete
    - Razorpay Payment Approval
```

### Funnel Metrics & Optimization Benchmarks
- **Step 1: Homepage/Recipe View to PDP** (Target: > 45%):
  - *CRO Tactic*: Implement direct "Shop Our Spreads" buttons and visual product carousels.
- **Step 2: PDP to Cart Addition** (Target: > 8%):
  - *CRO Tactic*: Highlight clean labels (preservative-free, organic eggs) and show clear variant toggles.
- **Step 3: Cart to Checkout Checkout** (Target: > 60%):
  - *CRO Tactic*: Keep the cart drawer clean. Show shipping thresholds (e.g., *Add ₹300 more for free delivery*) to encourage larger orders.
- **Step 4: Checkout Submission to Purchase** (Target: > 85%):
  - *CRO Tactic*: Use a single-page checkout, autofill fields, and support UPI quick payments.

---

## 2. CRO Guidelines for Mobile Devices
- **Sticky Add-to-Cart Banner**: On mobile screens, display a sticky bottom bar with "Add to Cart" and price indicators when the user scrolls past the main buy box.
- **UPI Deep Linking**: Configure Razorpay payments to trigger native UPI applications (like Google Pay, PhonePe, and Paytm) directly on the customer's phone, avoiding redirect screens.

---

## 3. Governance

### Ownership
- **Conversion Strategy & A/B testing**: Senior UX Designer / Product Manager
- **Transactional System Monitoring**: E-commerce Developer

### Assumptions
- A simpler checkout flow directly leads to higher conversion rates on mobile devices.
- Free shipping thresholds increase average order value (AOV).

### Risks & Mitigations
- **Risk**: High shipping costs at the final checkout step cause customers to abandon their carts.
  - *Mitigation*: Display shipping rates early on the product details pages and in the slide-out cart drawer, rather than waiting for the final checkout step.
