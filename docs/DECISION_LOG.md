# Decision Log: Moh Kaya Headless E-commerce Store

This document records the architectural, design, and project-level decisions made for the Moh Kaya web platform.

---

## 1. Key Architectural Decisions

### DEC-01: Decoupled Headless Architecture (Astro + WordPress/WooCommerce)
- **Status**: Approved
- **Rationale**:
  - Astro provides static site generation (SSG) and hybrid server-side rendering (SSR), allowing for extremely fast page loading (100 Lighthouse performance scores).
  - Traditional monolithic WordPress themes are bloated and struggle to meet Core Web Vitals on mobile, which impacts SEO rankings.
  - Headless structure allows the founder to use standard WordPress content management without sacrificing frontend speed.
- **Trade-offs**: Increased developer setup complexity; necessitates handling checkout, cart state, and payments via APIs instead of pre-built WordPress plugins.

### DEC-02: Hosting Infrastructure (Cloudflare Pages + Hostinger Premium)
- **Status**: Approved
- **Rationale**:
  - Hostinger Premium is already paid for and hosts the existing PHP environment for WordPress and WooCommerce.
  - Cloudflare Pages is free for static hosting, has an edge-cached CDN, and deploys directly from GitHub.
  - Avoids the cost of upgraded VPS setups or platforms like Vercel, matching the user's budget.
- **Trade-offs**: Hostinger shared hosting has resource limits; WordPress REST API queries must be kept minimal and cached to prevent CPU throttle.

### DEC-03: API Strategy (WordPress REST API for Initial Phase)
- **Status**: Approved
- **Rationale**:
  - Native WordPress REST API works out of the box without installing complex plugins like WPGraphQL on Hostinger.
  - Keeps setup simple for a 5-product catalog.
- **Trade-offs**: REST APIs fetch more data than needed (over-fetching). This will be mitigated by caching the API responses during the Astro build step.
- **Future Plan**: Migrate to WPGraphQL if CPT requirements expand.

### DEC-04: Payment Provider (Razorpay API)
- **Status**: Approved
- **Rationale**:
  - Razorpay is the leading payment gateway in India, offering UPI, mobile wallets, and credit card processing with seamless checkout integrations.
  - Native WooCommerce support makes backend refund/order processing reliable.
- **Trade-offs**: Transaction fees (2-3%) apply, and merchant approval requires verification documents.

---

## 2. Project Governance

### Ownership
- **Decision Logger**: Technical Program Manager / Tech Lead
- **Approver**: Anokhi Dasgupta (Founder)

### Assumptions
- The Astro static site builder will fetch data from WordPress only during builds or daily triggers, reducing load on Hostinger.
- Razorpay account verification will complete successfully before testing begins.

### Risks & Mitigations
- **Risk**: Shared Hostinger backend crashes during Astro build processes due to excessive API requests.
  - *Mitigation*: Implement throttle/pagination logic in Astro build scripts to space out API calls, or use a local JSON file cache during design iteration.

### Dependencies
- Continued support of REST API endpoints by Hostinger environment.
- Correct API keys created in WooCommerce backend.

### Future Considerations
- Introducing caching layers like Redis or Cloudflare KV for dynamic pricing checks on the client-side.
