# Sprint 5: Recipes Cookbook, Journal & Google Reviews Caching

This document outlines the tasks, outcomes, and checklists for the editorial content and reviews phase.

---

## 1. Sprint Editorial Tasks

### 1.1 Goal & Core Objective
- **Goal**: Implement the Recipes Cookbook and Journal sections on the frontend, set up custom schema markups, and configure Google Reviews integration.

### 1.2 Task Checklist
- [ ] **Task 5.1**: Build the Recipes Cookbook grid page (`/recipes`) with category filters.
- [ ] **Task 5.2**: Build the Recipe details page template (`/recipes/[slug]`), displaying prep times, ingredients, and instructions.
- [ ] **Task 5.3**: Add a custom print button that loads clean print layouts via CSS styles.
- [ ] **Task 5.4**: Integrate a product pairing widget, linking recipes to recommended spreads.
- [ ] **Task 5.5**: Build the Journal article page template (`/journal/[slug]`) using large serifs and pull quotes.
- [ ] **Task 5.6**: Configure the database cron job to fetch and cache Google reviews on WordPress.

---

## 2. Sprint Key Results & Deliverables
- **Cookbook Integration**: Active cookbook templates displaying recipes pulled from backend APIs.
- **Reviews Cache Validation**: Working custom API endpoint (`/wp-json/mohkaya/v1/cached-reviews`) serving cached Google place details.

---

## 3. Governance

### Ownership
- **Cookbook & Journal Development**: Front-End Developer
- **Reviews API Configuration**: Senior Web Developer

### Assumptions
- Content entries (recipes, stories) are uploaded in WordPress before the frontend page builds.

### Risks & Mitigations
- **Risk**: The Google API fails, causing reviews blocks on the homepage to display empty spaces.
  - *Mitigation*: Ensure fallback reviews are hardcoded in the codebase to display if the cached API returns empty.
