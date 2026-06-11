# Project Milestones & Deliverables: Moh Kaya

## 1. Project Milestones Timeline
The table below lists the critical milestones for the Moh Kaya headless platform launch, including expected target timelines (based on a 6-week development cycle).

| Milestone | Target Date | Title | Key Deliverable | Success Criteria |
| :--- | :--- | :--- | :--- | :--- |
| **M1** | Week 1 | Architecture & Schema | `SYSTEM_ARCHITECTURE.md` + CPT Setup in WordPress | Custom post types registered; WooCommerce catalog populated with 5 core products & variants. |
| **M2** | Week 2 | Astro Frontend Core | Boilerplate + Homepage + Shop Layout | Static home page and shop grids load locally with mock API data; 98+ Lighthouse scores. |
| **M3** | Week 3 | Cart & Variant Engine | Interactive Single Product Page (SPP) & Cart | Dynamic variant selector updates details; cart items persist in localStorage; checkout API responds. |
| **M4** | Week 4 | Editorial & Social Proof | Recipes Cookbook + Journal + Google Reviews | Recipes load with print functionality; review API caches locally; schemas generate validation passes. |
| **M5** | Week 5 | Gateway & Logistics | Razorpay Integration + Shipping Calculator | End-to-end checkout operates in Razorpay sandbox mode; shipping charges calculate by region. |
| **M6** | Week 6 | Production Launch | Hosting Config + Analytics + Domain Redirection | Site live on Cloudflare Pages; DNS configured; GSC, GA4, and Clarity recording metrics. |

---

## 2. Milestone Detail & Verification Checklists

### Milestone 1: Backend Architecture & Schema Setup
- **Objective**: Configure backend content repository to serve as a reliable API source.
- **Deliverables**:
  - Live subdomains: `cms.mohkaya.com` (running WordPress + WooCommerce).
  - Schema configuration: CPTs created for Recipes, Journal, Reviews, and FAQs.
  - Initial product input: 5 products configured with Classic vs. Vegan variants.

### Milestone 2: Astro Scaffolding & Visual Identity
- **Objective**: Construct the user interface with premium editorial styling.
- **Deliverables**:
  - Astro development project hosted on GitHub.
  - Tailwinds styling mapping brand colors (Forest Green, Caramel Gold, Soft Cream).
  - Static templates for Homepage, About Page, and Product Archive Page.

### Milestone 3: Reactive E-commerce Funnel
- **Objective**: Implement customer shopping interaction logic.
- **Deliverables**:
  - Astro product details pages querying live data from WooCommerce REST APIs.
  - Add-to-cart functionality operating via client-side JavaScript.
  - Dynamic local-storage-backed side drawer cart displaying items, subtotals, and checkout CTA.

### Milestone 4: Editorial Moat Integration
- **Objective**: Launch the brand's culinary education & authority features.
- **Deliverables**:
  - Astro recipes page routing: `/recipes` and `/recipes/[slug]`.
  - Rich JSON-LD markup validating correctly on Google’s Rich Results Testing Tool.
  - Local caching scheduler script pulling Google Reviews into the database.

### Milestone 5: Checkout & Payment System
- **Objective**: Enable secure, compliant transactions.
- **Deliverables**:
  - A secure billing checkout page collecting customer addresses, mobile numbers, and emails.
  - Integrated Razorpay overlay with active webhook setup for order verification.
  - GST-compliant invoice templates triggered automatically on order completion.

### Milestone 6: Deployment & Analytics Activation
- **Objective**: Launch and establish optimization tracking.
- **Deliverables**:
  - Live production site pointing to `mohkaya.com` via Cloudflare Pages.
  - RankMath SEO mapping active on Astro routes.
  - Active tracking on GA4, Google Search Console, and Microsoft Clarity.

---

## 3. Governance & Lifecycle

### Ownership
- **Milestone Tracking & Sign-off**: Technical Program Manager / Scrum Master
- **Client Sign-off**: Anokhi Dasgupta (Founder)

### Assumptions
- Creative assets (product photography, copy) are delivered on time for Milestone 2.
- The merchant KYC for Razorpay completes within the first 14 days of development.

### Risks & Mitigations
- **Risk**: Delay in Razorpay merchant onboarding blocks checkout launch.
  - *Mitigation*: Run early testing with Razorpay Sandbox credentials; switch keys to production environment immediately upon approval.

### Dependencies
- Access to Hostinger hosting console and DNS register controls.
