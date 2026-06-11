# System Architecture: Moh Kaya Decoupled Platform

## 1. System Overview
Moh Kaya uses a decoupled (headless) e-commerce system architecture. The architecture separates the user-facing storefront from the business logic and content management backends. This separation enables fast loading speeds on the frontend while providing a familiar content editing experience on the backend.

```mermaid
graph TD
    User([Customer Web Browser])
    
    subgraph CDN [Edge Delivery Layer - Cloudflare Pages]
        Astro[Astro Frontend Storefront]
    end

    subgraph Backend [Backend Engine - Hostinger Premium Hosting]
        WP[WordPress Core - Content CMS]
        WC[WooCommerce - Commerce Engine]
        DB[(MySQL Database)]
    end

    subgraph External [External Services]
        Razorpay[Razorpay API Gateway]
        Analytics[Google Analytics & Clarity]
    end

    %% User Interactions
    User -->|Queries pages & media| Astro
    User -->|Triggers payment overlay| Razorpay
    User -->|Sends telemetry| Analytics

    %% Frontend Interactions
    Astro -->|Build-time: Fetches content, products & reviews CPT| WP
    Astro -->|Client-side: Checks stock & pricing| WC
    Astro -->|Client-side: Submits checkout| WC

    %% Backend Integrations
    WP --> DB
    WC --> DB
    WC -->|Processes checkout hooks| Razorpay
```

---

## 2. Platform Architecture Layers

### Storefront Layer (Astro)
- **Role**: Serves the user interface (UI) to customers.
- **Rendering Model**: Hybrid. 
  - **Static Site Generation (SSG)**: Editorial contents (Homepage, About, Journal, Recipes, FAQs) are built as static HTML files and hosted on Cloudflare's global edge network.
  - **Server-Side Rendering (SSR) / Client Hydration**: Checkout page, cart interactions, and live product status components run client-side JavaScript to fetch real-time updates.

### Content & Commerce Layer (WordPress & WooCommerce)
- **Role**: Manages inventory, product options, taxonomies, blog posts, recipes, customer order logs, and transactional workflows.
- **API Interfaces**: Exposes data via WordPress REST API (`/wp-json/wp/v2/`) and WooCommerce REST API (`/wp-json/wc/v3/`).

### Payment & Checkout Integration Layer
- **Role**: Secure processing of credit card, UPI, and netbanking transactions.
- **Workflow**: The frontend loads the Razorpay checkout modal. Once payment is confirmed, Razorpay calls a webhook on WooCommerce to update order status.

---

## 3. System Governance

### Ownership
- **System Topology & Cloud Infrastructure**: Lead DevOps Engineer
- **Backend Architecture & Maintenance**: Lead WordPress Developer

### Assumptions
- DNS redirection points the apex domain `mohkaya.com` to Cloudflare Pages, and the subdomain `cms.mohkaya.com` directly to the Hostinger server IP.
- Hostinger's PHP configuration supports memory limits of at least 256MB to process WooCommerce API operations during build calls.

### Risks & Mitigations
- **Risk**: A spike in site traffic crashes the Hostinger backend, stopping checkout.
  - *Mitigation*: The frontend (Astro) is hosted on Cloudflare Pages, meaning browsing the website does not touch the Hostinger database. Only the add-to-cart check and checkout submissions call the backend. This isolated traffic mitigates backend overload.

### Dependencies
- Cloudflare Pages integration with GitHub repositories for automated build triggers on code updates.

### Future Considerations
- Introducing Redis or Memcached on Hostinger to speed up WordPress database query processing.
