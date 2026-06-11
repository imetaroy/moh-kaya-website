# A/B Testing & Optimization Experimentation Strategy

This document outlines the testing framework and experimentation roadmap for the Moh Kaya storefront.

---

## 1. Experimentation Framework & Tooling

### Tooling Strategy
Because we are using a statically generated frontend (Astro), traditional JavaScript testing scripts can slow down page load times and cause layout shifting. We will select and configure testing tools using one of two methods:
1. **Edge-Based Redirection (Cloudflare Pages Functions)**: Redirects users at the CDN level to different static page variations based on cookie checks. This method does not impact browser performance or load times.
2. **Privacy-Friendly Client Frameworks**: Integrates lightweight, performance-friendly tools (like **PostHog** or **VWO**) loaded via asynchronous scripts to run test variations.

---

## 2. Recommended Test Roadmap (Post-Launch)

### Experiment 1: Variant Selector Layout
- **Objective**: Determine if custom buttons convert better than standard dropdown selectors.
- **Variations**:
  - *Control*: Dropdown menu selector labeled "Choose Recipe Type."
  - *Challenger*: Two large buttons side-by-side: "Classic (Traditional Egg-based)" and "Vegan (100% Plant-based)."
- **Primary Metric**: Add-to-cart clicks.

### Experiment 2: Shipping Value Threshold Banner
- **Objective**: Determine if showing a free shipping threshold increases order values.
- **Variations**:
  - *Control*: Standard shipping policy notice (*Flat ₹150 for national air delivery*).
  - *Challenger*: A dynamic banner showing how close the cart is to free shipping (*Add ₹250 more for free delivery*).
- **Primary Metric**: Average Order Value (AOV).

### Experiment 3: Single-Page vs. Multi-Step Checkout
- **Objective**: Identify layout options that reduce checkout abandonment.
- **Variations**:
  - *Control*: A single page containing all contact, shipping, and payment options.
  - *Challenger*: A 2-step checkout separating contact details from payment fields.
- **Primary Metric**: Order conversion rate.

---

## 3. Governance

### Ownership
- **Experiment Design & Creative Assets**: Senior UX Designer / Brand Copywriter
- **Test Implementation & Validation**: Front-End Developer

### Assumptions
- Traffic volume is high enough to achieve statistical significance (e.g., minimum 5,000 unique monthly visitors).
- Edge-based redirects do not trigger search engine indexing penalties when correct canonical tags are used.

### Risks & Mitigations
- **Risk**: Dynamic split testing layouts degrade Core Web Vitals performance scores.
  - *Mitigation*: Run testing variations on server-side or CDN layers (such as Cloudflare Pages redirection) instead of relying on client-side JS layouts.
