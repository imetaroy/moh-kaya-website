# Detailed Functional Feature Requirements

This document details the functional requirements for each section of the Moh Kaya storefront.

---

## 1. Web Page & Section Specifications

### 1.1 Homepage
- **Hero Section**: Large header image, brand positioning statement, and a clear "Shop the Batch" CTA.
- **Fresh Batch Status**: Banner showing current batch details (e.g., *Batch cooked on June 10, next batch shipping on June 15*).
- **Featured Grid**: Lists 3 core products with variant selector indicators.
- **Founder’s Note**: Short text preview of Anokhi Dasgupta’s journey with a link to the complete story.
- **Recipes & Journal Previews**: Dynamic grids showing the latest 3 entries from the recipes CPT and journal.
- **Google Reviews Carousel**: Displays 4 and 5-star reviews pulled from the cached database.

### 1.2 Shop (Product Catalog Archive)
- **Grid Layout**: Displays the 5 core products.
- **Filtering**: Filters by variant type (Classic vs. Vegan).
- **Quick-Add**: Button to add items directly to the cart without leaving the archive page.

### 1.3 Product Detail Page (PDP)
- **Visuals**: Product image gallery showing variant-specific packaging.
- **Variant Selector**: Toggle switch between "Classic" (egg-based) and "Vegan" (plant-based). Selecting a option updates the price, SKU, nutrition label, and ingredients list.
- **Stock Status**: Displays active inventory messages (e.g., *Only 12 jars left in this batch*).

### 1.4 Recipes Cookbook
- **Archive Page (`/recipes`)**: Grid showing recipes, filterable by categories (Breakfast, Baking, Desserts).
- **Detail Page (`/recipes/[slug]`)**: Editorial layout with step-by-step instructions, prep times, difficulty indicators, print CSS buttons, and paired product recommendations.

### 1.5 Shopping Cart & Checkout Funnel
- **Side Drawer Cart**: Slides out when items are added. Displays product details, variant tags, subtotals, and a checkout button.
- **Checkout Page**: Secure page with fields for contact info, shipping address, and integration with the Razorpay modal.

---

## 2. Technical & Non-Functional Specifications
- **Accessibility**: Compliance with WCAG 2.1 AA standards (color contrast ratio > 4.5:1, keyboard navigability, semantic tags).
- **Performance**: Lighthouse performance scores of 95+ on mobile and desktop.
- **Data Privacy**: Secure checkout using SSL encryption and compliance with local guidelines for customer data storage.

---

## 3. Governance

### Ownership
- **Functional Requirements Sign-Off**: Principal Product Manager
- **Quality Assurance Verification**: QA Lead

### Assumptions
- Customer browser environments support modern JavaScript APIs (like ES6 and localStorage).

### Risks & Mitigations
- **Risk**: Dynamic elements (such as the variant selector) lag during user interaction.
  - *Mitigation*: Run variant changes locally in client memory rather than calling the API for every click. Keep all variant information inside the initial page payload.

### Dependencies
- Custom Post Type settings configured in the WordPress backend.
