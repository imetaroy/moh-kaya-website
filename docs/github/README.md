# Moh Kaya: Headless E-commerce Storefront

Moh Kaya is a premium direct-to-consumer (D2C) food brand based in Bengaluru, India, inspired by Southeast Asian Kopitiam culture.

This repository hosts the decoupled frontend storefront constructed using **Astro**, styled with **Tailwind CSS**, and integrated with a headless **WordPress** & **WooCommerce** backend.

---

## 1. Technological Stack Summary
- **Frontend Framework**: Astro (hybrid rendering)
- **Styling**: Tailwind CSS
- **CMS Backend**: Headless WordPress (`cms.mohkaya.com`)
- **Commerce Engine**: WooCommerce
- **Payments Gateway**: Razorpay API
- **Hosting**: Cloudflare Pages (Frontend) & Hostinger Premium (Backend)

---

## 2. Directory Layout Overview
```directory
/
├── docs/                     # Product, design, and engineering documentation
├── public/                   # Static assets (fonts, favicon)
├── src/                      # Source code
│   ├── components/           # UI components
│   ├── layouts/              # Page layouts
│   ├── pages/                # Page routes
│   ├── styles/               # Styling configuration
│   └── utils/                # API helpers and utilities
├── astro.config.mjs          # Astro configurations
├── package.json              # Dependencies
└── tailwind.config.mjs       # Tailwind configuration
```

---

## 3. Local Setup & Quick Start

1. Install project dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in the required keys:
   ```env
   PUBLIC_WORDPRESS_API_URL=https://cms.mohkaya.com/wp-json
   WOOCOMMERCE_CONSUMER_KEY=ck_xxxxxxxxxxxxxxxxxxxx
   WOOCOMMERCE_CONSUMER_SECRET=cs_xxxxxxxxxxxxxxxxxxxx
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
   *Open `http://localhost:4321` in your browser.*

4. Build the site for production:
   ```bash
   npm run build
   ```

---

## 4. Governance

### Ownership
- **Brand Proprietor**: Anokhi Dasgupta (Founder)
- **Technical Lead**: Lead Web Developer

### Assumptions
- The development workspace has Node.js (v18+) and npm installed.

### Risks & Mitigations
- **Risk**: API endpoint credentials exposed in client-side code bundles.
  - *Mitigation*: Ensure WooCommerce API credentials are used only in Astro server endpoints, never exposed in client-side files.
