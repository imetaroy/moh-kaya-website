# Technical Architecture: Astro Storefront & Integrations

## 1. Technical Framework Selection
The Moh Kaya frontend is constructed using **Astro**, styled with **Tailwind CSS**, and written in **TypeScript**.

- **Astro**: Selected for its "Islands Architecture" which keeps the page light by shipping zero client-side JavaScript by default. Dynamic components (like the shopping cart and checkout form) are hydrated individually as needed.
- **Tailwind CSS**: A utility-first CSS framework configuration mapping the brand's editorial color palette and typographic scale.
- **TypeScript**: Enforces type safety for all API payloads fetched from the WordPress and WooCommerce backends.

---

## 2. Page Rendering & Hydration Architecture
To meet Lighthouse targets, pages are split between **Static-Built** and **Dynamic-Hydrated** sections.

```mermaid
graph TD
    subgraph Astro Page Build
        Static[Static HTML Generation]
        Hydrated[Dynamic Island Hydration]
    end

    Static -->|Renders instantly| Hero[Hero Section]
    Static -->|Renders instantly| Content[Founder Story & Recipes]
    
    Hydrated -->|client:load| Cart[Cart Slide-Out Drawer]
    Hydrated -->|client:visible| Selector[Variant Selector Classic/Vegan]
    Hydrated -->|client:only| Checkout[Checkout Form Fields]
```

### Static Generation (SSG)
- **Applicable Pages**: `/` (Homepage), `/about`, `/recipes`, `/recipes/[slug]`, `/journal`, `/journal/[slug]`, `/faq`.
- **Method**: Astro generates these pages at build time. During the build, it queries WordPress via REST APIs to pull markdown-equivalent content and caches it into static HTML.

### Server-Side / Client Hydration (SSR & Dynamic Components)
- **Applicable Pages**: `/shop`, `/product/[slug]`, `/cart`, `/checkout`.
- **Method**:
  - The variant selector on `/product/[slug]` uses Astro's client hydration tag (`client:visible`) to dynamically update price and image states when clicked.
  - The cart drawer is client-hydrated (`client:load`) to manage shopping bags in real-time.
  - The checkout process handles user inputs and submits them directly to the backend.

---

## 3. Client-Side State Management (Cart & Sessions)
Since Astro does not enforce a global state framework, we use standard browser APIs and lightweight state management for the checkout funnel.

### Cart State Flow
- **Framework**: Lightweight state management using **Nano Stores** (or standard browser custom events).
- **Session Persistence**: Saved in browser `localStorage`.
- **Sync Mechanism**:
  1. Customer clicks "Add to Cart" on a product variant.
  2. Nano Stores updates the local state and updates `localStorage`.
  3. The cart drawer slides open and displays the selected item.
  4. On checkout, the cart items payload is sent to the WooCommerce Cart REST API to generate a checkout session.

---

## 4. Technical Governance

### Ownership
- **Frontend Technical Direction**: Senior Astro Engineer
- **State Management & JS Framework Integrations**: Front-End Developer

### Assumptions
- Modern browsers support ES modules and `localStorage` features (covering >99% of target demographics).
- Astro builds run in a Node.js runtime environment (version 18 or above).

### Risks & Mitigations
- **Risk**: Dynamic pricing changes made in WooCommerce are not immediately reflected on statically generated product landing pages.
  - *Mitigation*: Implement a client-side fetch script on the product detail page that checks the live API for stock status and prices, overriding static HTML placeholders immediately on load.

### Dependencies
- Node.js environment configured on deployment pipelines (GitHub Actions).

### Future Considerations
- Introducing service workers to prefetch editorial pages for instant navigation experiences.
