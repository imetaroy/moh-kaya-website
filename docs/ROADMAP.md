# Product Roadmap & Strategic Evolution: Moh Kaya

## 1. Product Roadmap Overview
The Moh Kaya release roadmap is structured across four phases to transition the store from a high-performance MVP to a mature, multi-channel food and lifestyle publication.

```mermaid
timeline
    title Moh Kaya Strategic Product Roadmap
    Phase 1 : WordPress Setup : Product Catalog : WooCommerce Config : Astro Boilerplate
    Phase 2 : Cart Integration : Variant Selector : Stripe/Razorpay Payments : Shipping API
    Phase 3 : Recipes Cookbook CPT : Journal & Stories CPT : Review Integration : SEO Structured Data
    Phase 4 : Subscriptions Plan : GraphQL Migration : Retail Store Locator : Automated Batch Alerts
```

---

## 2. Release & Execution Phases

### Phase 1: Core Content & Commerce Foundations (Sprint 0 - 3)
*Focus: Establish the backend headless CMS, store structure, and base developer workflows.*
- **Backend Setup**: Headless WordPress installation on `cms.mohkaya.com` (Hostinger). Custom Post Types (CPTs) registered for Recipes, Journal, Reviews, and FAQs.
- **Product Catalog Setup**: Five core products configured in WooCommerce with variant combinations (Classic vs. Vegan).
- **Frontend Scaffolding**: Astro project initialized with Tailwind CSS. Set up base layout, typography, and API clients.

### Phase 2: High-Conversion Purchase Funnel (Sprint 4)
*Focus: Deliver a seamless shopping, checkout, and payment experience.*
- **Product Details Pages**: Highly responsive variant selector dynamically displaying correct data.
- **Cart System**: High-performance, side-drawer cart written in reactive JavaScript/TypeScript, saving sessions to local storage.
- **Payment Gateway**: Integration of Razorpay API with support for UPI and card checkouts.
- **Transactional Notifications**: Configured WooCommerce emails with brand styling and automatic GST-compliant invoice generation.

### Phase 3: The Editorial Moat & Authority Launch (Sprint 5 - 6)
*Focus: Launch storytelling features, recipes cookbook, review integrations, and optimize for search engines.*
- **Recipes Cookbook**: Interactive, structured recipes with filters (Breakfast, Desserts), print layouts, and schema.
- **Journal**: Clean, drop-cap editorial layout for founder's stories.
- **Social Proof**: Google Reviews integration with API caching to prevent Lighthouse speed scores from dipping.
- **SEO & AI Search Optimization**: Rich schema markups (JSON-LD) for Products, Recipes, Articles, and FAQs to lock in search engine real estate.

### Phase 4: Scale, Retention & WPGraphQL Transition (Post-Launch)
*Focus: Build subscription programs, automate operations, and scale technology.*
- **Subscription Orders**: Native recurring order option in checkout using WooCommerce Subscriptions (e.g., monthly delivery of fresh Kaya).
- **WPGraphQL Migration**: Move from REST APIs to WPGraphQL to optimize query performance as the content catalog grows.
- **Batch Waitlists**: Automate push/email alerts when sold-out items are batched and restocked.
- **Store Locator**: Geographic map indicating premium coffee shop partners stocking Moh Kaya jars in metro areas.

---

## 3. Product Governance

### Ownership
- **Roadmap Planning & Vision**: Anokhi Dasgupta (Founder)
- **Technical Architecture Decisions**: Principal Software Architect

### Assumptions
- The initial Hostinger Premium plan remains capable of handling admin operations and serving REST API calls without performance degradation until monthly sessions exceed 100,000.
- Customer demand trends toward digital subscriptions for premium spreads.

### Risks & Mitigations
- **Risk**: Over-complicating features early on (e.g., moving to WPGraphQL too fast) delays launch.
  - *Mitigation*: Deliver Phase 1–3 strictly via standard REST API endpoints; only upgrade to GraphQL when query latency exceeds 250ms.

### Dependencies
- Success of the Razorpay merchant verification timeline.
- Delivery of high-resolution professional brand photography assets.

### Future Considerations
- Expanding the product catalog to include Southeast Asian breakfast accessories (traditional bread slicing knives, kaya toast boards).
