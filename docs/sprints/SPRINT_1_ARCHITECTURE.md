# Sprint 1: System Architecture, Database Schema & Scaffolding

This document outlines the tasks, outcomes, and checklists for the architecture definition phase.

---

## 1. Sprint Architecture Tasks

### 1.1 Goal & Core Objective
- **Goal**: Define backend Custom Post Types (CPTs), configure WooCommerce variants (Classic vs. Vegan), set up developer tooling, and align on API specifications.

### 1.2 Task Checklist
- [ ] **Task 1.1**: Register backend Custom Post Types for Recipes, Journal, Reviews, and FAQs.
- [ ] **Task 1.2**: Set up Advanced Custom Fields (ACF) schemas for recipe details and product specifications.
- [ ] **Task 1.3**: Configure the local development workspace using Astro, Tailwind, and TypeScript.
- [ ] **Task 1.4**: Configure ESLint and Prettier configs in the project repository.
- [ ] **Task 1.5**: Set up staging environments on Cloudflare Pages and Hostinger.

---

## 2. Sprint Key Results & Deliverables
- **ACF Schema Exports**: JSON configuration files saved in version control.
- **Project Boilerplate**: Working Astro storefront repository with configuration files set up.
- **REST API Endpoints**: Exposing raw CPT data on the staging domain (`cms.mohkaya.com`).

---

## 3. Governance

### Ownership
- **Architecture Sign-Off**: Principal Software Architect
- **Task Implementation**: Web Developers / DevOps Engineer

### Assumptions
- Server environments support PHP 8.1+ and MySQL 8.0+.

### Risks & Mitigations
- **Risk**: Staging subdomain API endpoints are slow or fail during early integration checks.
  - *Mitigation*: Enable standard caching (such as WP REST API cache) early in the development cycle.
