# UI Component Library Blueprint

This document defines the interface components used to construct the Moh Kaya storefront.

---

## 1. UI Component Library

```mermaid
graph TD
    subgraph Static Layout Components
        Header[Navigation Header]
        Footer[Information Footer]
        Hero[Editorial Hero]
        RecipeCard[Recipe Cookbook Card]
    end

    subgraph Hydrated Commerce Islands
        VarSelect[Variant Selector client:visible]
        CartDrawer[Cart Side Drawer client:load]
        Reviews[Reviews Carousel client:visible]
        Checkout[Checkout Form client:load]
    end
```

---

## 2. Component Layout & Functional Specifications

### 2.1 Navigation Header (Static Layout)
- **Role**: Site header containing the logo and main navigation links.
- **Props**: None (static).
- **Structure**: Uses a transparent background over hero images, shifting to a solid white background with a shadow when scrolled.

### 2.2 Editorial Hero (Static Layout)
- **Role**: Prominent home page banner featuring an image, tagline, and call to action.
- **Props**:
  - `title` (text)
  - `subtitle` (text)
  - `ctaText` (text)
  - `ctaUrl` (text)
  - `bgImage` (image object)

### 2.3 Recipe Cookbook Card (Static Layout)
- **Role**: Lists recipes in grids.
- **Props**:
  - `title` (text)
  - `prepTime` (text)
  - `difficulty` (text)
  - `slug` (text)
  - `thumbnail` (image object)

### 2.4 Variant Selector (Hydrated client:visible)
- **Role**: Toggle buttons to switch between product variations.
- **State Managed**: Active variation (`Classic` or `Vegan`).
- **Events Triggers**: Dispatch data changes to parent components when clicked to update pricing and images.

### 2.5 Shopping Cart Drawer (Hydrated client:load)
- **Role**: Slide-out cart displaying items, subtotals, and a checkout button.
- **State Managed**: Cart array, cart open state.

---

## 3. Governance

### Ownership
- **Component Design and Styling**: UX Designer
- **Astro Component Development**: Senior Astro Developer

### Assumptions
- Dynamic interactive components use Preact or lightweight vanilla Javascript to keep package sizes small.

### Risks & Mitigations
- **Risk**: Using too many JavaScript frameworks bloats page loading sizes.
  - *Mitigation*: Build components using native Astro templates, using JavaScript *only* for the variant selector and cart drawer.
