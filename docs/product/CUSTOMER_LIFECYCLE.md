# Customer Lifecycle & Engagement Strategy

This document details the strategies used across the customer lifecycle to acquire, engage, and retain customers.

---

## 1. Customer Lifecycle Stages

```mermaid
graph TD
    A[1. Acquisition: Social & SEO] --> B[2. Nurturing: Recipe Blog & Newsletter]
    B --> C[3. Conversion: Custom Checkout / Razorpay]
    C --> D[4. Retention: Batch Restock Emails]
    D --> E[5. Loyalty & Advocacy: Private Recipe Clubs]
```

### Stage 1: Acquisition (Traffic Generation)
- **Channels**: Organic search (SEO), content hubs (Recipes Cookbook), and founder storytelling (Instagram/Pinterest).
- **Target**: Users searching for Southeast Asian recipes, breakfast ideas, or premium artisanal spreads.

### Stage 2: Nurturing (Building Trust)
- **Touchpoints**: High-quality editorial content, ingredient sourcing stories, and clean nutritional profiles.
- **Conversion Capture**: The "Fresh Batch Newsletter Signup" captures email leads by promising priority access to new batches.

### Stage 3: Conversion (The Purchase Experience)
- **Action**: A fast, mobile-friendly checkout that supports UPI.
- **Confirmation**: A clean order confirmation email containing receipt details, shipping estimates, and tips on storing fresh Kaya.

### Stage 4: Retention (Encouraging Repeat Orders)
- **Follow-up Flows**: 7 days post-delivery, the system triggers an automated email:
  - *Title*: "How was your morning ritual?"
  - *Content*: Tips on pairing their purchased Kaya with coffees, a request for a Google Review, and a link to try new recipes.
- **Batch Alerts**: Automatic emails sent when out-of-stock items are re-cooked.

### Stage 5: Loyalty & Advocacy
- **VIP Access**: Customers with 3+ purchases receive invitations to test seasonal flavors (e.g., *Saffron Kaya*, *Mango Dessert Kaya*) before public release.
- **Social Sharing**: Encouraging customers to share pictures of their breakfasts on social media using custom hashtags.

---

## 2. Platform Governance

### Ownership
- **Lifecycle Campaigns & Copywriting**: Brand Strategist / Founder
- **Automated Workflows & Integrations**: DevOps Engineer

### Assumptions
- Customers are willing to provide their email address in exchange for early access to limited food batches.
- Email marketing is the primary channel for driving repeat orders.

### Risks & Mitigations
- **Risk**: Customers find automated follow-ups intrusive, leading to high unsubscribe rates.
  - *Mitigation*: Limit automated emails to a maximum of two per month, focusing on recipe guides and batch updates rather than promotional discounts.

### Dependencies
- Integration between WooCommerce and an email provider (such as Mailchimp or Klaviyo).
