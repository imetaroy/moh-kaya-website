# Web Accessibility Guidelines (WCAG 2.1 AA)

This document outlines the accessibility compliance standards for the Moh Kaya storefront.

---

## 1. Accessibility Standards & Goals
We target WCAG 2.1 Level AA compliance to ensure our website is usable for all customers, including those with visual or motor impairments.

- **Primary Target**: 100/100 Lighthouse Accessibility Score.
- **Auditing Tools**: Lighthouse Accessibility Audits and axe DevTools (Chrome extension).

---

## 2. Accessibility Checklist

### 2.1 Typography & Visual Contrast
- **Color Contrast**: Enforce a minimum contrast ratio of 4.5:1 for body copy and 3:1 for large headers.
- **Font Resizing**: Ensure layout scales properly when text sizes are increased up to 200% in browser settings.

### 2.2 Screen Reader Support (Semantic HTML)
- **Alt Text**: All product images and recipe illustrations must include descriptive alt text.
  - *Correct alt text*: `alt="Glass jar of Moh Kaya Pandan Classic Jam on wooden table next to sliced bread"`
  - *Incorrect alt text*: `alt="Image of product"` or `alt="pandan_kaya_new_final"`
- **ARIA Attributes**: Use ARIA attributes (`aria-expanded`, `aria-hidden`) on dynamic elements like the slide-out cart drawer.

### 2.3 Keyboard Navigation
- **Focus Indicators**: Ensure interactive elements (buttons, links, form fields) display clear focus outlines when navigated using a keyboard.
- **Logical Tab Order**: Navigation order follows the visual structure of the page (top-to-bottom, left-to-right).

---

## 3. Governance

### Ownership
- **Accessibility Design Audits**: Senior UI/UX Designer
- **A11y Frontend Validation**: Front-End Developer

### Assumptions
- Modern browsers support standard HTML accessibility features out of the box.

### Risks & Mitigations
- **Risk**: Custom input fields (like the variant selector buttons) are skipped by screen readers.
  - *Mitigation*: Build custom buttons using standard HTML `<button>` elements with clear labels, avoiding unmapped generic `<div>` tags.
