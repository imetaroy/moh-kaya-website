# Brand Color System & Tailwind Configuration

This document specifies the color codes, typography colors, and button hover states for the Moh Kaya storefront.

---

## 1. Color Palette Matrix

Below is the list of hex codes and HSL parameters for the brand's color palette:

| Palette Name | HSL Value | Hex Code | Purpose |
| :--- | :--- | :--- | :--- |
| **Deep Forest Green** | `hsl(150, 42%, 11%)` | `#0A231C` | Primary headers, footer backgrounds, dark banners |
| **Caramel Gold** | `hsl(38, 55%, 52%)` | `#C68A3E` | Action buttons, highlights, hover borders |
| **Soft Cream** | `hsl(40, 36%, 93%)` | `#ECE6DB` | Cards, input fields, navigation sub-headers |
| **Warm Ivory** | `hsl(40, 50%, 97%)` | `#FAF8F5` | Global page background |
| **Pandan Green** | `hsl(122, 39%, 45%)` | `#4BA852` | Recipe classifications, in-stock indicators |
| **Soot Black** | `hsl(0, 0%, 15%)` | `#262626` | Body text, standard descriptions |

---

## 2. Interactive Element States

### Button Configurations
1. **Primary Action Button (Forest Green Background)**:
   - *Default state*: `#0A231C` background, `#FAF8F5` text.
   - *Hover state*: Background shifts to `#C68A3E` (Caramel Gold) over 0.25 seconds.
2. **Secondary Outline Button (Border Accent)**:
   - *Default state*: Transparent background, `#0A231C` border.
   - *Hover state*: Solid `#0A231C` background with `#FAF8F5` text.

### Border & Input Box Configurations
- **Default Borders**: Thin 1px borders using `#ECE6DB` (Soft Cream).
- **Active Form Fields**: Focus borders shift to `#C68A3E` (Caramel Gold).

---

## 3. Governance

### Ownership
- **Color Palettes & Identity Approvals**: Anokhi Dasgupta (Founder)
- **Tailwind Configurations**: Senior Frontend Engineer

### Assumptions
- Modern browser screens display HSL color values accurately.

### Risks & Mitigations
- **Risk**: Low-contrast text elements fail accessibility standards.
  - *Mitigation*: Run color contrast checks on all text/background combinations to ensure they meet WCAG AA standards (minimum contrast ratio of 4.5:1).
