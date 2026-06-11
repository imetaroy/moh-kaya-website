# Moh Kaya — Headless E-Commerce Workspace

Welcome to the development workspace for **Moh Kaya**, a premium direct-to-consumer (D2C) food brand based in Bengaluru, India.

This repository contains the Astro storefront codebase and project documentation.

## 1. Documentation Index
The project documentation is organized under the following directories:

- **General Project Documentation** ([/docs](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs)):
  - [PROJECT_VISION.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/PROJECT_VISION.md) — Brand positioning, visual direction, and business model.
  - [PRODUCT_REQUIREMENTS_DOCUMENT.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/PRODUCT_REQUIREMENTS_DOCUMENT.md) — Functional specifications and page-level requirements.
  - [BUSINESS_REQUIREMENTS.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/BUSINESS_REQUIREMENTS.md) — Product catalogs, shipping, taxes, and payments.
  - [SUCCESS_METRICS.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/SUCCESS_METRICS.md) — Lighthouse benchmarks, Core Web Vitals, and business KPIs.
  - [ROADMAP.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/ROADMAP.md) — Release phases and project roadmap.
  - [MILESTONES.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/MILESTONES.md) — Core milestones, target dates, and key results.
  - [RISK_REGISTER.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/RISK_REGISTER.md) — Risk assessments and mitigations.
  - [DECISION_LOG.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/DECISION_LOG.md) — Architectural and project decisions.

- **System Architecture** ([/docs/architecture](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/architecture)):
  - [SYSTEM_ARCHITECTURE.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/architecture/SYSTEM_ARCHITECTURE.md) — Overall headless system topology.
  - [TECHNICAL_ARCHITECTURE.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/architecture/TECHNICAL_ARCHITECTURE.md) — Astro page rendering models and state logic.
  - [DATABASE_SCHEMA.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/architecture/DATABASE_SCHEMA.md) — WordPress MySQL schemas and custom fields.
  - [WORDPRESS_ARCHITECTURE.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/architecture/WORDPRESS_ARCHITECTURE.md) — Subdomain redirects, plugins, and custom post configurations.
  - [WOOCOMMERCE_ARCHITECTURE.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/architecture/WOOCOMMERCE_ARCHITECTURE.md) — Inventory rules, shipping zones, and payments.
  - [API_ARCHITECTURE.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/architecture/API_ARCHITECTURE.md) — REST API endpoints and data payloads.
  - [HOSTING_ARCHITECTURE.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/architecture/HOSTING_ARCHITECTURE.md) — Cloudflare and Hostinger configurations.
  - [DEPLOYMENT_ARCHITECTURE.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/architecture/DEPLOYMENT_ARCHITECTURE.md) — Git-driven deployment pipelines.
  - [SECURITY_ARCHITECTURE.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/architecture/SECURITY_ARCHITECTURE.md) — API security controls, CORS, and PCI rules.
  - [SCALABILITY_PLAN.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/architecture/SCALABILITY_PLAN.md) — High-traffic optimization strategies.
  - [PERFORMANCE_STRATEGY.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/architecture/PERFORMANCE_STRATEGY.md) — Image strategies and script optimizations.
  - [GOOGLE_REVIEWS_ARCHITECTURE.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/architecture/GOOGLE_REVIEWS_ARCHITECTURE.md) — Review caching schedules.

- **Product & UX Strategy** ([/docs/product](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/product)):
  - [USER_PERSONAS.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/product/USER_PERSONAS.md) — Target profiles.
  - [USER_JOURNEYS.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/product/USER_JOURNEYS.md) — Path mappings.
  - [CUSTOMER_LIFECYCLE.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/product/CUSTOMER_LIFECYCLE.md) — Lifecycle stages and loyalty triggers.
  - [PRODUCT_CATALOG.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/product/PRODUCT_CATALOG.md) — 200g jar flavor profiles, prices, ingredients, and SKUs.
  - [EMAIL_AUTOMATION_STRATEGY.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/product/EMAIL_AUTOMATION_STRATEGY.md) — Automated welcome, cart, and restock email triggers.
  - [FEATURE_REQUIREMENTS.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/product/FEATURE_REQUIREMENTS.md) — Detailed feature requirements.
  - [ANALYTICS_TRACKING_PLAN.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/product/ANALYTICS_TRACKING_PLAN.md) — GA4 parameters.
  - [EVENT_TRACKING.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/product/EVENT_TRACKING.md) — Event tracking code templates.
  - [CONVERSION_FUNNEL.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/product/CONVERSION_FUNNEL.md) — Funnel drop-offs and mobile designs.
  - [AB_TESTING_STRATEGY.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/product/AB_TESTING_STRATEGY.md) — Test ideas and tooling strategies.

- **Content & SEO Strategy** ([/docs/content](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/content)):
  - [CONTENT_STRATEGY.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/content/CONTENT_STRATEGY.md) — Editorial guidelines and tone.
  - [FOUNDER_CONTENT_STRATEGY.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/content/FOUNDER_CONTENT_STRATEGY.md) — Founder branding, authority, and story arcs.
  - [CONTENT_REPURPOSING_SYSTEM.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/content/CONTENT_REPURPOSING_SYSTEM.md) — Core asset repurposing pathways.
  - [EDITORIAL_CALENDAR_FRAMEWORK.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/content/EDITORIAL_CALENDAR_FRAMEWORK.md) — Monthly content planner cycles.
  - [SEO_STRATEGY.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/content/SEO_STRATEGY.md) — Organic Google and AI search optimization.
  - [KEYWORD_ARCHITECTURE.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/content/KEYWORD_ARCHITECTURE.md) — Priority keyword target destinations.
  - [INFORMATION_ARCHITECTURE.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/content/INFORMATION_ARCHITECTURE.md) — Navigation mapping.
  - [URL_ARCHITECTURE.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/content/URL_ARCHITECTURE.md) — Clean URL conventions.
  - [INTERNAL_LINKING_STRATEGY.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/content/INTERNAL_LINKING_STRATEGY.md) — Silo linking models.
  - [CONTENT_PILLARS.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/content/CONTENT_PILLARS.md) — Core brand storytelling themes.
  - [RECIPE_ARCHITECTURE.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/content/RECIPE_ARCHITECTURE.md) — Custom CPT layouts and schemas.

- **Brand Design System** ([/docs/design](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/design)):
  - [DESIGN_SYSTEM.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/design/DESIGN_SYSTEM.md) — Core brand design system.
  - [BRAND_GUIDELINES.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/design/BRAND_GUIDELINES.md) — Brand guidelines and packaging specs.
  - [COLOR_SYSTEM.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/design/COLOR_SYSTEM.md) — Tailwind custom color configurations.
  - [TYPOGRAPHY_SYSTEM.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/design/TYPOGRAPHY_SYSTEM.md) — Typographic scales.
  - [COMPONENT_LIBRARY.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/design/COMPONENT_LIBRARY.md) — Key UI components.
  - [ACCESSIBILITY_GUIDELINES.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/design/ACCESSIBILITY_GUIDELINES.md) — Accessibility guidelines.

- **Engineering Standards** ([/docs/engineering](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/engineering)):
  - [REPOSITORY_STRUCTURE.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/engineering/REPOSITORY_STRUCTURE.md) — Repository structure description.
  - [CODING_STANDARDS.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/engineering/CODING_STANDARDS.md) — Prettier and commit message rules.
  - [CONTRIBUTION_GUIDE.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/engineering/CONTRIBUTION_GUIDE.md) — Workspace configuration guides.
  - [BRANCHING_STRATEGY.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/engineering/BRANCHING_STRATEGY.md) — Git branching models.
  - [CI_CD_PLAN.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/engineering/CI_CD_PLAN.md) — GitHub Actions configurations.
  - [TESTING_STRATEGY.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/engineering/TESTING_STRATEGY.md) — Vitest and Playwright setups.
  - [MONITORING_PLAN.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/engineering/MONITORING_PLAN.md) — Sentry and Uptime setups.

- **Sprint Execution Roadmap** ([/docs/sprints](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/sprints)):
  - [SPRINT_0_DISCOVERY.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/sprints/SPRINT_0_DISCOVERY.md) — Discovery & assets check.
  - [SPRINT_1_ARCHITECTURE.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/sprints/SPRINT_1_ARCHITECTURE.md) — Schema and environment setups.
  - [SPRINT_2_WORDPRESS_SETUP.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/sprints/SPRINT_2_WORDPRESS_SETUP.md) — WordPress subdomain setups.
  - [SPRINT_3_WOOCOMMERCE_SETUP.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/sprints/SPRINT_3_WOOCOMMERCE_SETUP.md) — WooCommerce parameters, taxes, and gateways.
  - [SPRINT_4_FRONTEND_BUILD.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/sprints/SPRINT_4_FRONTEND_BUILD.md) — Astro storefront layouts.
  - [SPRINT_5_RECIPES.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/sprints/SPRINT_5_RECIPES.md) — Recipes and review APIs.
  - [SPRINT_6_SEO.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/sprints/SPRINT_6_SEO.md) — Schema tests and audits.
  - [SPRINT_7_LAUNCH.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/sprints/SPRINT_7_LAUNCH.md) — Deploy and Domain configurations.

- **GitHub Settings Templates** ([/docs/github](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/github)):
  - [README.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/github/README.md) — Frontend README file.
  - [CHANGELOG.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/github/CHANGELOG.md) — Release notes.
  - [PROJECT_BOARD_STRUCTURE.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/github/PROJECT_BOARD_STRUCTURE.md) — Project tracking boards.
  - [ISSUE_TEMPLATE.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/github/ISSUE_TEMPLATE.md) — Issue templates.
  - [PR_TEMPLATE.md](file:///Users/prasant/Documents/Moh%20Kaya/moh-kaya-headless-wp/docs/github/PR_TEMPLATE.md) — Pull request checklists.

---

## 2. Quickstart Workspace Setup
To run the storefront locally:
1. Install project dependencies:
   ```bash
   npm install
   ```
2. Build the static pages locally:
   ```bash
   npm run build
   ```
3. Start the local server:
   ```bash
   npm run dev
   ```
   *Open `http://localhost:4321` in your browser.*
