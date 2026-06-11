# Sprint 2: Headless WordPress Installation & CPT Configurations

This document outlines the tasks, outcomes, and checklists for the WordPress backend setup phase.

---

## 1. Sprint WordPress Setup Tasks

### 1.1 Goal & Core Objective
- **Goal**: Configure the Hostinger WordPress environment to serve as a headless CMS, install required plugins, and set up the Gutenberg content editor.

### 1.2 Task Checklist
- [ ] **Task 2.1**: Install WordPress on the subdomain `cms.mohkaya.com` with SSL enabled.
- [ ] **Task 2.2**: Install required plugins (ACF Pro, RankMath, Redirection, JWT Auth).
- [ ] **Task 2.3**: Enable Custom Post Types (Recipes, Journal, Reviews) and verify they are exposed in the REST API (`show_in_rest => true`).
- [ ] **Task 2.4**: Set up redirection rules to forward frontend visitors to the main domain `mohkaya.com`.
- [ ] **Task 2.5**: Test and verify the Gutenberg block layout matches brand editorial guidelines.

---

## 2. Sprint Key Results & Deliverables
- **WordPress Admin Site**: Active content manager dashboard on the staging domain.
- **REST Endpoints Validation**: Verified JSON endpoints (e.g., `/wp-json/wp/v2/recipes`) returning structured content.

---

## 3. Governance

### Ownership
- **WordPress Backend Configurations**: Lead WordPress Developer
- **Content Editor Workflows**: Brand Content Manager

### Assumptions
- Hostinger server settings allow custom redirection rules in the `.htaccess` configuration file.

### Risks & Mitigations
- **Risk**: Search engines index the WordPress subdomain instead of the main storefront.
  - *Mitigation*: Configure RankMath to apply `noindex` tags across all pages on the backend domain.
