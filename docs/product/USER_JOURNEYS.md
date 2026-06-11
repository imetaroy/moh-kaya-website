# User Journey Maps: Discovery to Conversion

This document details the step-by-step user journeys on the Moh Kaya website, showing how users navigate from discovery to purchase.

---

## 1. Journey Path: Editorial to Commerce (Recipe Reader)

This path represents a user discovering the brand through social media or search engine recipes, reading the content, and purchasing.

```mermaid
graph LR
    Search[Google Search / Instagram] -->|Link| Recipe[Recipe Page: /recipes/kaya-toast]
    Recipe -->|Learns| Pairings[Product Pairings Widget]
    Pairings -->|Selects Classic| Product[Product Page: /product/pandan-kaya]
    Product -->|Adds to Cart| Drawer[Cart Drawer Opens]
    Drawer -->|Initiates Checkout| Checkout[Secure Checkout]
    Checkout -->|UPI Payment| Confirmation[Success Receipt]
```

### Steps & Actions
1. **Discovery**: Customer searches for *"traditional Kaya toast recipe"* and clicks on the Moh Kaya recipe page.
2. **Engagement**: User reads the recipe, reviews prep steps, and sees the *Product Pairings* widget recommending *Pandan Kaya (Classic)*.
3. **Product Evaluation**: User clicks the product link, reviews ingredients, confirms it is nut-free and uses organic eggs, and selects the 200g Classic jar.
4. **Purchase Action**: User clicks "Add to Cart", selects "UPI Quick Pay" in checkout, and completes the payment.

---

## 2. Journey Path: Repeat Buyer (Batch Notification Alert)

This path represents existing customers returning to purchase fresh batches.

1. **Trigger**: Customer receives an email notification: *"Fresh Batch of Caramel Kaya cooked today—100 jars available."*
2. **Access**: Clicks the email link and lands on `/product/caramel-kaya`.
3. **Validation**: Selects the *Vegan* variation, checks the current batch shipping date displayed on the product page.
4. **Fast Checkout**: Uses cached browser details to complete payment in under 30 seconds.

---

## 3. UX Design Guidelines for Journeys
- **Zero Friction**: The side-cart drawer is accessible from all pages, allowing users to check out without loading a intermediate cart page.
- **Contextual Commerce**: Recipe cards include direct "Add Pairing to Cart" buttons to make shopping easier for recipe readers.
- **Informative Empty States**: When a product variant is out of stock, the standard button is replaced with an email registration form: *"Alert me when the next batch is cooked."*

---

## 4. Governance

### Ownership
- **User Journey Optimization**: Senior UX Designer / Frontend Engineer
- **Cart Funnel Monitoring**: E-commerce Operations Manager

### Assumptions
- Customers value the convenience of mobile payment options (like UPI) over cash-on-delivery.
- The recipe cookbook provides a strong pathway for customer acquisition.

### Risks & Mitigations
- **Risk**: Users get lost in long editorial blog posts and do not navigate to the store page.
  - *Mitigation*: Implement sticky navigation bars with a clear, minimalist "Shop" button that remains visible during scrolling.
