# URL Routing Architecture & Redirect Rules

This document outlines the routing structure, canonical configurations, and redirect rules for the Moh Kaya storefront.

---

## 1. Storefront URL Directory

Below is the list of URL routes for the storefront (`mohkaya.com`):

| Page Category | Public URL Path | Astro File Route | Source Content CPT |
| :--- | :--- | :--- | :--- |
| **Home** | `/` | `src/pages/index.astro` | Static Block + Home API |
| **Shop Landing** | `/shop` | `src/pages/shop/index.astro` | WooCommerce API List |
| **Product Detail** | `/product/[slug]` | `src/pages/product/[slug].astro`| WooCommerce API Details|
| **Recipes Archive**| `/recipes` | `src/pages/recipes/index.astro` | CPT: Recipe (List) |
| **Recipe Detail** | `/recipes/[slug]` | `src/pages/recipes/[slug].astro`| CPT: Recipe (Single) |
| **Journal Archive**| `/journal` | `src/pages/journal/index.astro` | CPT: Journal (List) |
| **Journal Detail** | `/journal/[slug]` | `src/pages/journal/[slug].astro`| CPT: Journal (Single) |
| **About Page** | `/about` | `src/pages/about.astro` | Static content |
| **FAQ Page** | `/faq` | `src/pages/faq.astro` | CPT: FAQ (List) |
| **Checkout Portal**| `/checkout` | `src/pages/checkout.astro` | Astro Server Rendered |
| **Receipt Page** | `/checkout/thank-you` | `src/pages/checkout/thank-you.astro` | WooCommerce Order API |

---

## 2. URL Style & Redirect Rules

### URL Style Guidelines
- **Format**: Lowercase URL slugs using hyphens instead of spaces or underscores (e.g., `/product/pandan-kaya` instead of `/product/Pandan_Kaya`).
- **Trailing Slashes**: Slugs are standardized *without* trailing slashes (e.g., `/about` instead of `/about/`). Astro is configured with:
  ```javascript
  // astro.config.mjs
  export default {
    trailingSlash: 'never'
  }
  ```

### Redirect Configurations (Cloudflare Redirects)
To protect backend routes, traffic to the WordPress subdomain is redirected back to the storefront:
- **Rule**: Redirect all non-API and non-admin requests from `cms.mohkaya.com` back to `mohkaya.com`.
  - *Source URL*: `cms.mohkaya.com/product/example-kaya`
  - *Redirect Target (301)*: `mohkaya.com/product/example-kaya`

---

## 3. Governance

### Ownership
- **Routing Setup & Redirects**: Lead DevOps Engineer
- **Slug Verification & Audits**: SEO Architect

### Assumptions
- Decoupled links dynamically load the correct page templates using Astro's dynamic routing.
- Standard 301 redirects preserve SEO link equity during URL adjustments.

### Risks & Mitigations
- **Risk**: Creating duplicate page entries if pages load with and without trailing slashes.
  - *Mitigation*: Configure canonical URL tags on all pages to point to the version without a trailing slash.
