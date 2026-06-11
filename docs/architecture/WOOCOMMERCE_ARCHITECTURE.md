# WooCommerce Architecture & Checkout Integrations

## 1. Commerce Store Architecture
WooCommerce manages the e-commerce operations, including checkout sessions, customer inventory, sales tax, shipping rates, and payment gateways. The Astro frontend uses WooCommerce's API to construct custom cart and checkout pages.

```mermaid
sequenceDiagram
    participant Customer as Customer Browser
    participant Astro as Astro Storefront
    participant WC as WooCommerce (Backend)
    participant Razorpay as Razorpay API
    
    Customer->>Astro: Add to Cart (Variant SKU)
    Astro->>Customer: Updates Cart State (localStorage)
    Customer->>Astro: Submits Checkout Form
    Astro->>WC: POST /wp-json/wc/v3/orders (Pending)
    WC-->>Astro: Returns Order ID & Key
    Astro->>Customer: Loads Razorpay Checkout Modal
    Customer->>Razorpay: Submits Payment Details
    Razorpay-->>Customer: Success Response
    Razorpay->>WC: Webhook: payment.authorized / captured
    WC->>WC: Update Order Status to "Processing"
    WC->>Customer: Triggers transactional Email
    Astro->>Customer: Redirects to /checkout/thank-you
```

---

## 2. Product Catalog & Variant Configuration
- **Product Type**: Variable Product.
- **Global Product Attribute**: `Recipe Type`
  - Values: `Classic` (traditional egg-based), `Vegan` (100% plant-based)
- **Inventory Settings**: Stock tracked at the variant level. Backorders disabled to enforce batch limits.
- **Dynamic Catalog Processing**: Astro queries `/wp-json/wc/v3/products` to build index pages. For single product views, it fetches product details, variations, pricing, and stock status.

### 2.1 Product Variant Matrix

| Parent Product | item_group_id | Variant | SKU | Regular Weight | Description context |
|---|---|---|---|---|---|
| Caramel Kaya | caramel-kaya-200g | Classic | CK-200G-CLASSIC | 200g | Traditional egg-based recipe |
| Caramel Kaya | caramel-kaya-200g | Vegan | CK-200G-VEGAN | 200g | 100% plant-based coconut cream |
| Pandan Kaya | pandan-kaya-200g | Classic | PK-200G-CLASSIC | 200g | Authentic pandan leaf infusion |
| Pandan Kaya | pandan-kaya-200g | Vegan | PK-200G-VEGAN | 200g | Plant-based fresh pandan extract |
| Cardamom Kaya | cardamom-kaya-200g | Classic | CDK-200G-CLASSIC| 200g | Cardamom spiced classic kaya |
| Cardamom Kaya | cardamom-kaya-200g | Vegan | CDK-200G-VEGAN | 200g | Plant-based cardamom spread |
| Mango Dessert Kaya | mango-dessert-kaya-200g | Classic | MDK-200G-CLASSIC| 200g | Tropical mango classic blend |
| Mango Dessert Kaya | mango-dessert-kaya-200g | Vegan | MDK-200G-VEGAN | 200g | Plant-based sweet mango spread |
| Saffron Kaya | saffron-kaya-200g | Classic | SK-200G-CLASSIC | 200g | Ultra-luxury classic saffron |
| Saffron Kaya | saffron-kaya-200g | Vegan | SK-200G-VEGAN | 200g | Plant-based saffron spread |

### 2.2 Google Merchant Feed & SEO Mapping
To align with Google Merchant Center requirements, both variants share a common parent identifier:
- **`item_group_id`**: Matches the parent ID (e.g., `caramel-kaya-200g`).
- **SKU**: Unique per variant (e.g., `CK-200G-CLASSIC` and `CK-200G-VEGAN`).
- **Product Title**: Distinct variant titles (e.g., `Caramel Kaya — Classic` vs. `Caramel Kaya — Vegan`).
- **Availability / Pricing / Inventory**: Managed separately per variation record in WooCommerce.

### 2.3 Structured Data (Offer Schema Mapping)
The JSON-LD Product schema rendered by Astro on `/product/[slug]` represents the parent product container holding multiple dynamic variation offers. Each variant maps to a unique `Offer` object containing:
- `@type`: `"Offer"`
- `sku`: Variant SKU.
- `price`: Variant-specific price.
- `priceCurrency`: `"INR"`
- `availability`: `"https://schema.org/InStock"` or `"https://schema.org/OutOfStock"`.
- `url`: Canonical variant link (e.g., `/product/caramel-kaya?recipe=classic`).
- `name`: Variant title name.
- `itemCondition`: `"https://schema.org/NewCondition"`.
- `seller`: `{"@type": "Organization", "name": "Moh Kaya"}`

---

## 3. Shipping Zones, Tax Calculations, & Razorpay Integration

### Shipping Configuration
1. **Hyperlocal (Bengaluru)**:
   - *Zip Codes*: Filtered for Bangalore urban boundaries.
   - *Methods*: Flat Rate (₹100) or Free Shipping for orders over ₹1,200.
2. **National (Pan-India)**:
   - *Methods*: Flat Rate (₹150) for express air courier delivery.

### GST Configuration
- **Tax Rates**: 18% GST (HSN Code 2106 for food spreads) calculated as part of the price or added during checkout depending on retail strategy.
- **Regional Breakdown**:
  - Out of Karnataka: IGST (18%)
  - Inside Karnataka: CGST (9%) + SGST (9%)

### Razorpay Payments Setup
- **Integration**: WooCommerce uses the official Razorpay plugin to create payment links or API orders.
- **Authorization Flow**:
  1. The checkout page requests an order creation on WooCommerce.
  2. The frontend loads the Razorpay checkout overlay using the generated order keys.
  3. WooCommerce listens for the Razorpay payment confirmation webhook (`payment.authorized`). Upon receiving it, it updates the order status from *Pending Payment* to *Processing*, triggering inventory deductions and shipping tickets.

---

## 4. Governance

### Ownership
- **WooCommerce Admin & Inventory Updates**: Anokhi Dasgupta (Founder)
- **E-Commerce API Integrations**: Senior WooCommerce Developer

### Assumptions
- Razorpay handles payment details securely (the Astro storefront does not store credit card or netbanking details, ensuring PCI compliance).
- Standard WooCommerce rest endpoints are enabled and accessible securely via HTTPS credentials.

### Risks & Mitigations
- **Risk**: A customer makes a payment in Razorpay, but network issues prevent the webhook from reaching WooCommerce, leaving the order marked as "Unpaid."
  - *Mitigation*: Enable Razorpay's auto-capture settings and configure a backup checkout checker cron job to verify unpaid orders against Razorpay's ledger API every hour.

### Dependencies
- An active SSL certificate on `cms.mohkaya.com` for secure payment processing.
- Verified Razorpay merchant credentials.
