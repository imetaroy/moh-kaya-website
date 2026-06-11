# Product Requirements Document (PRD): Moh Kaya Headless Platform

## 1. Project Background & Target Audience
Moh Kaya is a premium food brand selling small-batch, artisanal Kaya jam. The brand needs a high-performance, aesthetically stunning headless e-commerce store. 

### Target Audience
- **The Ritualist**: Appreciates slow mornings, premium tea/coffee, and gourmet breakfast products.
- **The Culinarist**: Seeks authentic international flavors and likes to experiment with premium recipes.
- **The Health & Ethical Buyer**: Focuses on high-quality ingredients, clean labels, and looks for premium vegan alternatives.

---

## 2. Functional Feature Requirements & Acceptance Criteria

### Feature 1: Decoupled E-commerce Engine (WooCommerce REST API Integration)
- **Description**: Frontend (Astro) queries product data, details, inventory, and variants dynamically from WooCommerce on `cms.mohkaya.com`.
- **Acceptance Criteria**:
  1. Product list and details load within 1.5 seconds on mobile 3G connections.
  2. Inventory updates dynamically; out-of-stock variations disable the "Add to Cart" button and display "Join Batch Waitlist".
  3. Support cart session persistence across browser reloads using local storage and WooCommerce cart endpoints.

### Feature 2: High-End Variant Selector ("Choose your recipe")
- **Description**: Every product details page (PDP) represents a single parent product publicly (e.g., `Caramel Kaya`). Below the main description, a clean, modern selector labeled `Choose your recipe` allows customers to toggle between variants:
  - **Classic**: Traditional egg-based recipes.
  - **Vegan**: 100% plant-based recipes.
  Separate public product routes are *not* created for SEO (unless required later for specific search campaign landing pages).
- **Acceptance Criteria**:
  1. Selecting a variant instantly updates the product image gallery, regular pricing, dynamic stock availability, ingredients details, nutrition notes, and SKU.
  2. Variant changes update the URL query string (e.g., `?recipe=vegan` or `?recipe=classic`) without a full page reload.
  3. Unique SKUs map exactly to: `CK-200G-CLASSIC`, `CK-200G-VEGAN`, `PK-200G-CLASSIC`, `PK-200G-VEGAN`, `CDK-200G-CLASSIC`, `CDK-200G-VEGAN`, `MDK-200G-CLASSIC`, `MDK-200G-VEGAN`, `SK-200G-CLASSIC`, `SK-200G-VEGAN`.
  4. Google Merchant Center compatibility requires both variants to share a common `item_group_id` matching the parent (e.g., `caramel-kaya-200g`), while serving distinct titles (e.g., `Caramel Kaya — Classic` vs. `Caramel Kaya — Vegan`) and descriptions.
  5. The JSON-LD schema renders the parent product container holding multiple distinct `Offer` schema entities (each referencing its respective SKU, price, availability status, and variant name).

### Feature 3: Editorial Recipes Cookbook
- **Description**: A premium recipes section completely separate from the Journal.
- **Acceptance Criteria**:
  1. Separate routing: `/recipes` (archive) and `/recipes/[slug]` (single recipe).
  2. Custom recipe fields must render Prep Time, Cook Time, Total Time, Difficulty, Servings, Ingredients, Equipment, Instructions, and Nutrition.
  3. Include a "Print Recipe" button that generates a clean, styled print layout (CSS `@media print`).
  4. Features "Product Pairings" referencing product nodes with direct "Add to Cart" buttons.

### Feature 4: Premium Editorial Journal
- **Description**: High-end publication space for stories behind ingredients, breakfast culture, and brand vision.
- **Acceptance Criteria**:
  1. Separate routing: `/journal` (archive) and `/journal/[slug]` (single post).
  2. Support long-form rich text layout with large serif drop caps, editorial callouts, and multi-image galleries.

### Feature 5: Fresh Batch Notifications & Availability
- **Description**: Notification system highlighting when new artisanal batches are cooked and shipped.
- **Acceptance Criteria**:
  1. Home page features a prominent "Current Batch Status" indicator (e.g., *Batch cooked on June 10, shipping next on June 12*).
  2. Call-to-action (CTA) to "Subscribe for Fresh Batch Alerts" linked to email signup.

### Feature 6: Google Reviews Integration
- **Description**: Prominent displaying of Google Reviews on crucial pages to establish trust.
- **Acceptance Criteria**:
  1. Review data must be fetched, cached locally (to avoid API rate limits/performance bottlenecks), and refreshed via a daily cron job.
  2. Display reviews elegantly on the Homepage, Product Pages, About Page, and a dedicated Reviews Page.
  3. Display aggregate ratings schema (`AggregateRating`) on search engines.

---

## 3. Product Roadmap & Release Phases
- **Phase 1: Foundations & Architecture**: WordPress backend configuration, WooCommerce product catalog creation, CPT configurations, and initial Astro scaffolding.
- **Phase 2: Core Store & Cart**: Catalog landing, single product page with dynamic variant selector, cart drawer, and local storage integration.
- **Phase 3: Editorial Moat**: Recipes cookbook, Journal, Founder stories, and Google reviews implementation.
- **Phase 4: Checkout & Payment**: WooCommerce cart integration, shipping API config, Razorpay payment gateway integration, and order emails.
- **Phase 5: Launch & SEO**: Metadata mapping, RankMath export, schema configuration, GA4/Clarity activation, and final performance tuning.

---

## 4. Operational Governance

### Ownership
- **Product Definition & Sign-off**: Anokhi Dasgupta (Founder)
- **Implementation & QA**: Lead Web Engineer

### Assumptions
- Decoupled API calls to `cms.mohkaya.com` will execute within acceptable limits (<200ms TTFB for API).
- WooCommerce will handle order processing, transaction emails, taxes, and inventory management out-of-the-box.

### Risks & Mitigations
- **Risk**: Dynamic pricing changes in WooCommerce may not sync immediately with static site generation (SSG) in Astro.
  - *Mitigation*: Leverage Astro’s hybrid rendering (SSR) for cart, checkout, and product details checking, or client-side fetch for real-time pricing and stock status on static pages.

### Dependencies
- Hostinger server hosting availability and SSL setup for WordPress subdomains.
- Razorpay API credentials activation.

### Future Considerations
- Introducing standard subscription mechanisms (WooCommerce Subscriptions) for repeat customers.
- Building a mobile application for premium buyers if desktop/mobile web conversion rates exceed 4%.
