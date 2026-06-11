# Risk Register: Moh Kaya Headless E-commerce Store

The following register details the technical, commercial, operational, and design risks associated with the Moh Kaya decoupled website, along with impact ratings and mitigation strategies.

---

## 1. Risk Matrix Reference
* **Impact Scale**: 1 (Insignificant) to 5 (Catastrophic)
* **Probability Scale**: 1 (Rare) to 5 (Almost Certain)
* **Risk Score**: Probability × Impact (1 to 25)

| Risk ID | Category | Description | Prob | Imp | Score | Mitigation Strategy | Owner |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **R-01** | Technical | **WooCommerce API Latency**: Slow REST API responses from Hostinger backend slow down product pages. | 3 | 4 | **12** | Implement local caching of product details at build time in Astro (SSG). Fetch only real-time stock/pricing client-side. | Tech Architect |
| **R-02** | Operations| **Product Spoilage**: Decoupled store processes orders, but regional transit delays lead to spoiled kaya jars. | 2 | 5 | **10** | Enable only premium air courier shipping for out-of-Bangalore orders. Limit shipping dates (e.g., ship Mon-Wed to avoid weekend warehouse holds). | Founder |
| **R-03** | Checkout | **Razorpay KYB Delays**: Gateway onboarding takes longer than expected, delaying store launch. | 3 | 3 | **9** | Submit KYB documentation in Week 1. Build and test checkout with Sandbox credentials. Have a backup gateway (e.g., Cashfree or PayU) ready. | TPM |
| **R-04** | SEO | **Indexing Latency**: Decoupled frontend routes are not crawled or indexed by Google. | 2 | 4 | **8** | Deploy dynamic sitemaps, structured JSON-LD schemas, and register urls directly via Google Indexing API or RankMath Instant Indexing. | SEO Architect |
| **R-05** | Content | **WordPress Editing Overhead**: Editorial workflow is too complex for the founder (Markdown/API sync issues). | 4 | 2 | **8** | Configure a standard Gutenberg editor with ACF (Advanced Custom Fields) on the WordPress subdomain. Avoid custom coding in WordPress. | Lead Engineer |
| **R-06** | Security | **Headless API Abuse**: Malicious scripts attack public WooCommerce endpoints (creating spam carts). | 2 | 4 | **8** | Implement Cloudflare WAF rules on `cms.mohkaya.com`. Limit WooCommerce REST API requests using CORS rules. | DevOps Eng |

---

## 2. Detailed Mitigation & Monitoring Plans

### R-01: WooCommerce REST API Latency
* **Trigger**: API response from Hostinger takes > 1 second, causing blank spaces on product pages or lagging variant selector updates.
* **Monitoring**: Set up UptimeRobot or Cloudflare analytics tracking on `cms.mohkaya.com/wp-json/wc/v3/`.
* **Action Plan**:
  1. Leverage Astro’s static regeneration (`getStaticPaths`) to cache product descriptions, dimensions, and metadata during the build step.
  2. Perform client-side fetches *only* for dynamic parameters: `price` and `stock_status` using a lightweight React/Preact component or native JavaScript `fetch()`.
  3. Enable Redis Object Cache on the Hostinger server.

### R-02: Product Spoilage in Transit
* **Trigger**: Temperature-sensitive Kaya jam remains in transit for over 72 hours under hot regional conditions, resulting in spoilage.
* **Monitoring**: Track transit logs and customer refund requests related to sourness or broken vacuum seals.
* **Action Plan**:
  1. Enforce regional shipping bans for zip codes that require transit times over 3 days.
  2. Implement thermal insulation liners and ice packs in packaging.
  3. Clearly state storage guidelines (e.g., *Refrigerate upon arrival*) on shipping emails and product packaging.

---

## 3. Governance

### Ownership
- **Risk Registry Maintenance**: Technical Program Manager (TPM)
- **Technical Review**: Principal Software Architect
- **Operational Review**: Anokhi Dasgupta (Founder)

### Assumptions
- The server hosting WordPress backend has basic firewall protection enabled.
- Air courier services deliver within 48 hours for metro tier-1 cities.

### Dependencies
- Success of the Razorpay KYB verification process.
- Reliability of Hostinger's hosting infrastructure and API response times.

### Future Considerations
- Migrate from REST API to a GraphQL endpoint (WPGraphQL) to run highly efficient, targeted queries.
