# Analytics Tracking Plan: GA4 & Clarity Architecture

This document outlines the analytics tracking plan for the Moh Kaya web platform.

---

## 1. Tracking Architecture & Tool Stack
We use a lightweight analytics stack to measure user behavior and site performance without slowing down page loading.

- **Google Analytics 4 (GA4)**: Configured via a measurement ID (`G-XXXXXXXXXX`) to track page views, user demographics, and e-commerce conversions.
- **Microsoft Clarity**: Records user sessions and generates heatmaps to identify layout friction, especially on mobile checkout pages.

---

## 2. GA4 Event Configuration & Custom Dimensions

### Pageview Tracking
- **Rule**: Page views are tracked automatically on static routes. For dynamic cart and checkout transitions, page view events are triggered manually via client-side scripts to capture the user flow.

### E-Commerce Events List
We track key steps in the shopping funnel:

| Event Name | Trigger Condition | Data Parameters |
| :--- | :--- | :--- |
| `view_item` | User opens a product page | `item_id`, `item_name`, `price`, `item_category` |
| `select_item` | User toggles a variant (Classic vs. Vegan) | `item_id`, `variant_name`, `price` |
| `add_to_cart` | User clicks the "Add to Cart" button | `item_id`, `item_name`, `quantity`, `price` |
| `begin_checkout` | User opens the checkout page | `value`, `currency`, `items` (array) |
| `purchase` | Payment confirmation from Razorpay | `transaction_id`, `value`, `shipping`, `tax`, `items` |

### Custom Dimensions
To segment customer data, we register custom dimensions in the GA4 property:
- `product_variant_type`: Values: `Classic` or `Vegan`.
- `batch_availability_status`: Values: `in-stock` or `waitlist-active`.
- `recipe_pairing_click`: Tracks if a product was added to the cart from a recipe page pairing link.

---

## 3. Implementation Guidelines
- **Script Loading**: Scripts load asynchronously. External trackers are loaded after the first user interaction (scroll, click) to preserve Lighthouse performance scores.
- **GDPR & Privacy Compliance**: Customer IP addresses are anonymized automatically. No personally identifiable information (PII) is sent to Google Analytics or Microsoft Clarity.

---

## 4. Governance

### Ownership
- **Analytics Configuration & Auditing**: Technical Project Manager / Analytics Specialist
- **Marketing Segment Auditing**: Brand Strategist

### Assumptions
- Customers accept cookie consents where required by local guidelines.
- GA4 properties are configured to accept server-side events if we route webhooks through WooCommerce.

### Risks & Mitigations
- **Risk**: Adblockers block Google Analytics, leading to under-reported conversion data.
  - *Mitigation*: Use WooCommerce backend sales logs as the source of truth for transaction numbers and revenue data.

### Dependencies
- Active Google Tag Manager or GA4 property credentials.
