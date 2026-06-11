# Typography System & Typographic Scale

This document specifies the font pairings, font weights, line heights, and styling rules for the Moh Kaya storefront.

---

## 1. Font Family Pairing System
The typographic system uses an elegant editorial serif for headings and a clean, readable sans-serif for body copy.

- **Primary Headings (Serif)**: *Playfair Display* (Alternative: Georgia, serif).
- **Body & Interface Text (Sans-serif)**: *Inter* (Alternative: system-ui, sans-serif).

---

## 2. Typographic Scale & Properties

Below is the typographic properties table:

| Class Name | Font Family | Size (Desktop) | Size (Mobile) | Line Height | Weight |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `text-display` | Playfair Display | `4.25rem` (68px) | `2.75rem` (44px) | `1.1` | Regular (400) |
| `text-h1` | Playfair Display | `3.00rem` (48px) | `2.25rem` (36px) | `1.2` | Semibold (600) |
| `text-h2` | Playfair Display | `2.00rem` (32px) | `1.75rem` (28px) | `1.3` | Regular (400) |
| `text-h3` | Playfair Display | `1.50rem` (24px) | `1.25rem` (20px) | `1.4` | Medium (500) |
| `text-body-lg` | Inter | `1.125rem` (18px) | `1.00rem` (16px) | `1.6` | Light (300) |
| `text-body-rg` | Inter | `1.00rem` (16px) | `0.93rem` (15px) | `1.6` | Regular (400) |
| `text-caption` | Inter | `0.875rem` (14px) | `0.80rem` (12px) | `1.5` | Regular (400) |

---

## 3. Typographic Rules & Best Practices
- **Drop Caps**: Editorial blog posts use a larger drop-cap letter for the first paragraph:
  ```css
  .editorial-drop-cap::first-letter {
    font-family: 'Playfair Display', serif;
    font-size: 4.5rem;
    float: left;
    line-height: 1;
    margin-right: 0.5rem;
    color: #0A231C;
  }
  ```
- **Line Length**: Limit the width of body text columns to a maximum of `65ch` (characters per line) to make reading long articles easier.

---

## 4. Governance

### Ownership
- **Creative Typography Approvals**: Anokhi Dasgupta (Founder)
- **Tailwind Font Configs**: Frontend Engineer

### Assumptions
- Browsers load web fonts asynchronously without causing layout shifts.

### Risks & Mitigations
- **Risk**: Pages display generic fallback fonts while web fonts are loading.
  - *Mitigation*: Configure fonts using the modern CSS `font-display: swap` property to display fallback fonts immediately, replacing them once web fonts load.
