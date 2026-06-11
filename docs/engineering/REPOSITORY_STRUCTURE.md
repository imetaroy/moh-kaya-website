# Codebase Repository Structure & Directory Tree

This document outlines the folder layout and repository structure for the Moh Kaya storefront.

---

## 1. Directory Layout

The codebase uses a standard Astro project layout:

```directory
/
├── .github/                  # CI/CD Workflows
│   └── workflows/
│       └── deploy.yml        # Cloudflare Pages Build Script
├── docs/                     # Product & Architecture Documentation
│   ├── architecture/
│   ├── content/
│   ├── design/
│   ├── engineering/
│   ├── product/
│   └── sprints/
├── public/                   # Static Media Assets
│   ├── favicon.ico
│   └── fonts/                # Local Brand Fonts
├── src/                      # Source Code Directory
│   ├── components/           # UI Elements
│   │   ├── common/           # Header, Footer, Button
│   │   ├── ecommerce/        # CartDrawer, VariantSelector
│   │   └── recipe/           # RecipeCard, PrintWidget
│   ├── layouts/              # Core Page Layouts
│   │   └── MainLayout.astro
│   ├── pages/                # Page Routes
│   │   ├── index.astro       # Homepage
│   │   ├── shop/
│   │   │   └── index.astro   # Shop Archive
│   │   ├── product/
│   │   │   └── [slug].astro  # Product detail
│   │   ├── recipes/
│   │   │   ├── index.astro   # Recipe Archive
│   │   │   └── [slug].astro  # Recipe Detail
│   │   └── journal/
│   │       ├── index.astro   # Journal Archive
│   │       └── [slug].astro  # Journal Detail
│   ├── styles/               # Styling System
│   │   └── global.css        # Tailwind directives
│   └── utils/                # Helper utilities
│       ├── api.ts            # API Client
│       └── helpers.ts        # Helper functions
├── astro.config.mjs          # Astro Config
├── package.json              # Dependencies
├── tailwind.config.mjs       # Tailwind Config
└── tsconfig.json             # TypeScript Config
```

---

## 2. Configuration Files & Responsibilities
- **`astro.config.mjs`**: Configures rendering modes (hybrid), dynamic routing, and integrations (such as Tailwind and sitemaps).
- **`tailwind.config.mjs`**: Maps the brand's design system tokens, typography scales, and custom HSL colors.
- **`tsconfig.json`**: Enforces strict TypeScript rules, type-checking, and path aliases (e.g., `@components/*` points to `src/components/*`).

---

## 3. Governance

### Ownership
- **Repository Setup & Structure maintenance**: Lead Web Engineer
- **CI/CD Integrations**: DevOps Engineer

### Assumptions
- The repository is hosted on GitHub as a private repository.

### Risks & Mitigations
- **Risk**: The codebase becomes disorganized as new CPTs and components are added.
  - *Mitigation*: Enforce a strict review checklist to verify that all new components are placed in the correct directories before pull requests are approved.
