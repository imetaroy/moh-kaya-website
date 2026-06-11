# Documentation Gap Analysis: Moh Kaya Headless Platform

This gap analysis audits the generated documentation files for **Moh Kaya** to identify missing decisions, architectural ambiguities, and specification gaps.

---

## 1. Executive Summary of Gaps
While the generated documentation establishes a strong foundation, several key details are missing that could lead to development bottlenecks:

- **Critical**: WooCommerce Cart/Checkout API session persistence, payment callback webhook security, and the lack of a defined refund/return policy for perishable food items.
- **High**: Google Places API quota limits, cookie consent analytics blocking, and dynamic price/inventory sync between WooCommerce and Astro.
- **Medium**: Custom schemas for Founder Stories and Batch Updates CPTs, Robots.txt redirection mappings, and page-load budget metrics.
- **Low**: Metric/imperial toggles for recipes, video formats for instructions, and preview branch configurations on Cloudflare Pages.

---

## 2. Priority Gap Matrix

### 2.1 Critical Priority Gaps

#### Perishable Food Return & Refund Policy (Business Decision)
- **Status**: Missing.
- **Analysis**: Food products cannot easily be returned due to hygiene and temperature rules. 
- **Impact**: Without a clear policy, payment gateway validation (Razorpay compliance checks) will fail, and customer support will struggle with damage disputes.
- **Recommendation**: Define a strict "No Returns, Replacement Only on Transit Damage" policy, requiring photo proof within 24 hours of delivery.

#### WooCommerce Session & Cart Synchronization (WooCommerce Architecture)
- **Status**: Ambiguous.
- **Analysis**: Standard WooCommerce relies on PHP session cookies (`wp_woocommerce_session_`). A decoupled Astro frontend cannot natively access or set these cookies across subdomains without explicit configuration.
- **Impact**: Cart items may disappear when refreshing the page, or guest checkout sessions may conflict.
- **Recommendation**: Formally adopt the **WooCommerce Store API** (`/wp-json/wc/store/v1/`) which natively supports token-based cart tokens in headers (`X-WC-Store-API-Nonce` or authorization headers).

#### Payment Webhook Verification & Order Capture Security (Technical Decision)
- **Status**: Underspecified.
- **Analysis**: We noted that Razorpay triggers a webhook (`payment.authorized`). If webhook signature validation is not specified, attackers could forge payloads to mark unpaid orders as "Processing."
- **Impact**: Financial loss via forged order processing.
- **Recommendation**: Specify signature validation using the Razorpay Webhook Secret header verification within the WooCommerce endpoint config.

---

### 2.2 High Priority Gaps

#### Dynamic Catalog Sync & Price/Inventory Hydration (Technical Decision)
- **Status**: Missing concrete implementation.
- **Analysis**: If Astro builds statically, changes in pricing or stock status in WooCommerce are not updated until the next build. 
- **Impact**: Users could order out-of-stock items, or see outdated prices.
- **Recommendation**: Define client-side JS hydration that queries the live WooCommerce variation endpoint `/wp-json/wc/v3/products/<id>/variations` immediately on product page load to override static HTML prices.

#### Analytics Consent & Cookie Banner Integration (Analytics / GDPR Compliance)
- **Status**: Missing.
- **Analysis**: Under GDPR and Indian privacy guidelines, GA4 and Microsoft Clarity trackers must be blocked until the user opts in.
- **Impact**: Privacy violations and lack of clear tag trigger conditions.
- **Recommendation**: Document a Cookie Consent Banner component flow, detailing how scripts remain blocked in Astro until `consent_granted` cookies are set.

#### Google Places API Rate Limit & Local Caching Schema (Google Reviews)
- **Status**: Underspecified database schema.
- **Analysis**: The Places API details requests are billed per call. While we suggested WP-Cron cache, the database storage location is not specified.
- **Impact**: Exceeding Google Cloud budgets or database clutter.
- **Recommendation**: Explicitly specify caching inside the `wp_options` table as a serialized array with a 24-hour expiration transient key (`_transient_mohkaya_reviews`).

---

### 2.3 Medium Priority Gaps

#### Custom Post Types Content Models (Content Models)
- **Status**: Partially missing.
- **Analysis**: While `recipe` and `journal` content structures were detailed, `faq`, `founder_story`, and `fresh_batch` post type fields were left out.
- **Impact**: Developers will construct inconsistent schemas for FAQ groupings or batch status banners.
- **Recommendation**: Specify the following fields:
  - **CPT `faq`**: `faq_question` (text), `faq_answer` (wysiwyg), `faq_category` (select: Shipping, Ingredients, Storage).
  - **CPT `fresh_batch`**: `batch_status` (select: Cooking, Curing, Shipping, Sold Out), `ship_date` (date), `alert_list_id` (text).

#### Technical Performance Budgets & Page Load Audits (Acceptance Criteria)
- **Status**: Lacks specific metrics.
- **Analysis**: Target Lighthouse is set to 95+, but physical asset size budgets are not defined.
- **Impact**: Large javascript bundles or raw images could easily drop scores.
- **Recommendation**: Set clear budgets: Total page weight < 1.5MB, CSS payload < 50KB, client JS payload < 80KB.

#### Subdomain Robots.txt & Crawling Safeguards (SEO Strategy)
- **Status**: Underspecified.
- **Analysis**: Headless setups risk duplicate content indexing if search engines crawl the WordPress subdomain directly.
- **Impact**: SEO search indexing dilution and duplicate page listings.
- **Recommendation**: Document the precise `robots.txt` configuration for `cms.mohkaya.com` (`Disallow: /`) and define canonical URL properties mapping back to the apex domain `mohkaya.com` on all Astro pages.

---

### 2.4 Low Priority Gaps

#### Recipe Media & Formatting Toggles (Recipes Cookbook)
- **Status**: Missing.
- **Analysis**: No specification for print-to-PDF layout overrides or video support for cooking steps.
- **Impact**: Limited usability for home cooks who prefer video guides.
- **Recommendation**: Add a `video_embed_url` field to the instruction step repeater, and configure CSS print styles to render QR codes pointing to recipe URLs.

#### Cloudflare Pages Preview Branch Configurations (Deployment)
- **Status**: Missing settings.
- **Analysis**: Previews are noted, but environment configurations for database targets on preview builds are omitted.
- **Impact**: Preview branches could read or write to the live production database.
- **Recommendation**: Document environment variables inside Cloudflare Pages dashboard matching staging credentials for pull requests.

---

## 3. Governance

### Ownership
- **Gap Resolution & Document Updates**: Technical Program Manager
- **Approver**: Principal Software Architect / Product Owner
