# Brand Design System & Design Tokens

This document defines the core styling system, typography rules, layout tokens, and tailwind classes for the Moh Kaya storefront.

---

## 1. Visual Aesthetics & Inspiration
The brand design is inspired by high-end editorial and lifestyle botanical aesthetics. It uses elegant serifs, generous white space, and warm organic colors to create a premium feel.

- **Aesthetic References**: *Flamingo Estate*, *Aesop*, *Brightland*, *Kinfolk*.
- **Key Characteristics**: Premium editorial, rustic luxury, organic sophistication, clean layouts.

---

## 2. Design Tokens

### 2.1 Color Palette Tokens (Tailwind Configuration)
Colors use HSL values to provide precise control over brand elements.

| Color Token Name | Tailwind Utility Class | HSL Value | Purpose |
| :--- | :--- | :--- | :--- |
| **Forest Green** | `bg-forest-green` / `text-forest-green` | `hsl(150, 42%, 11%)` | Primary background, headers, major links |
| **Caramel Gold** | `bg-caramel-gold` | `hsl(38, 55%, 52%)` | Accents, buttons, highlights |
| **Soft Cream** | `bg-soft-cream` | `hsl(40, 36%, 93%)` | Secondary backgrounds, cards |
| **Warm Ivory** | `bg-warm-ivory` | `hsl(40, 50%, 97%)` | Global page background |
| **Pandan Green** | `text-pandan-green` | `hsl(122, 39%, 45%)` | Sub-headers, success labels |

### 2.2 Typography Scale (Fluid Scale)
We use elegant editorial serifs for headings and clean, readable sans-serifs for body copy.

- **Editorial Headings**: *Playfair Display* or *Outfit Serif* (Fallback: Georgia, serif).
- **Body Copy**: *Inter* or *Roboto* (Fallback: system-sans, sans-serif).

| Element | CSS Tailwind Class | Size (Fluid Range) | Purpose |
| :--- | :--- | :--- | :--- |
| **Display Header**| `text-display` | `3rem - 4.5rem` | Hero title sections |
| **H1 Heading** | `text-h1` | `2.2rem - 3rem` | Page headers, article titles |
| **H2 Heading** | `text-h2` | `1.8rem - 2.2rem` | Section headers |
| **Body Large** | `text-body-lg` | `1.1rem - 1.25rem`| Introductory text |
| **Body Regular** | `text-body-reg` | `1rem` | Standard body text, descriptions |
| **Caption** | `text-caption` | `0.85rem` | Disclaimers, recipe timings |

### 2. Spacing Scale & Layout Grid
- **Global Spacing Base**: `0.25rem` (4px).
- **Layout Spacing**:
  - `p-safe`: Enforces a 1.5rem (24px) padding margin on mobile devices.
  - `p-desktop`: Enforces a 4rem (64px) padding margin on desktop monitors.
- **Grids**: Standard 12-column layouts for desktop, collapsing to 1-column layouts on mobile screens.

---

## 3. Micro-Animations & Interface Hover Effects
To keep the site feeling dynamic, we use smooth transitions and interactive hover states.

- **Interactive Hover Transitions**: Buttons fade and scale smoothly when hovered:
  ```css
  .btn-primary {
    transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  }
  .btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(28, 47, 34, 0.15);
  }
  ```
- **Cart Toggle Drawer**: The shopping cart drawer slides in from the right edge over 0.4 seconds.

---

## 4. Governance

### Ownership
- **Design Token Maintenance**: Senior UI/UX Designer
- **Tailwind Integrations & Code Implementation**: Frontend Web Developer

### Assumptions
- Modern browser layouts support native CSS variables.
- Fluid typography scales scale down on smaller mobile screens.

### Risks & Mitigations
- **Risk**: Dynamic hover animations lag on low-performance mobile devices.
  - *Mitigation*: Use GPU-accelerated CSS properties (like `transform` and `opacity`) for animations, avoiding properties (like `margin` or `width`) that trigger layout recalculations.
