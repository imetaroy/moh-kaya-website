# Scalability Plan: Growth & High-Traffic Architecture

## 1. High-Traffic Scaling Strategy
The storefront uses a headless setup where the frontend is separated from the backend. This architecture helps the site handle traffic spikes, such as during promotions or new batch announcements, without crashing.

```mermaid
graph TD
    subgraph Edge Network
        Users[10,000+ Concurrent Visitors] -->|Edge requests| CF[Cloudflare Pages Global CDN]
        CF -->|Serves Static HTML| Users
    end

    subgraph Origin Server
        CF -->|Dynamic Checkout Requests| WP[WooCommerce on Hostinger]
        WP -->|Queries| Redis[Redis Object Cache]
        WP -->|Saves orders| DB[(MySQL Database)]
    end
```

### Static Page Scale (Global Edge CDN)
- **Scale Capability**: Infinite scaling. Static pages (Homepage, Products, Recipes, Journal) are served from Cloudflare's Edge CDN.
- **Resources**: Edge delivery does not use Hostinger's resources, allowing the site to handle large traffic spikes without upgrading the hosting plan.

### Commerce Backend Scale (Dynamic Checkout API)
Dynamic checkout operations (adding items to the cart, submitting orders) communicate directly with the Hostinger server database. To support early operations without complex database setups:
1. **Build-Time Content Caching**: Astro fetches and compiles content pages during the build process, serving static HTML from the CDN edge. This eliminates 95% of server queries compared to traditional monolithic setups.
2. **Local Cart Operations**: Cart additions and item lists are managed client-side in browser `localStorage`. No WooCommerce session endpoints or persistent database writing is triggered until the checkout button is clicked.
3. **Database Cleanups (Weekly)**: Standard cron configurations run basic database cleanups to purge expired WooCommerce cart logs and draft revisions, keeping database sizes small.

---

## 2. Infrastructure Expansion Path (Future Scale)
If monthly traffic exceeds 100,000 sessions or backend orders exceed 1,000 per day, the system will scale using the following path:

1. **Step 1: Hostinger VPS Upgrade**: Move the WordPress backend from shared hosting to a managed VPS with dedicated CPU and RAM resources.
2. **Step 2: Database Partitioning**: Separate the database engine onto a dedicated MySQL server instance.
3. **Step 3: WPGraphQL Migration**: Replace the REST API with WPGraphQL to query only required data fields, reducing payload sizes.

---

## 3. Governance

### Ownership
- **Infrastructure Scaling & Database Optimization**: DevOps Engineer
- **Backend Optimizations**: Senior WooCommerce Engineer

### Assumptions
- Cloudflare Pages continues to offer unlimited bandwidth on its base service tier.
- Database bottlenecks occur primarily on the `wp_options` and `wp_postmeta` tables under write-heavy loads.

### Risks & Mitigations
- **Risk**: API calls from the Astro build process throttle the shared Hostinger server, causing database connection errors.
  - *Mitigation*: Limit the build process to run during off-peak hours (e.g., midnight) and implement batch limits in the Astro fetching scripts.

### Dependencies
- Active WooCommerce REST API keys for frontend orders.
