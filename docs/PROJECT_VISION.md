# Project Vision: Moh Kaya

## 1. Executive Summary & Brand Core
Moh Kaya is a Bangalore-based premium food brand bringing the rich heritage of Southeast Asian Kopitiam culture to India through slow-crafted, artisanal Kaya jam. Founded by Anokhi Dasgupta, Moh Kaya stands at the intersection of quiet luxury, slow mornings, and culinary craftsmanship. It is not merely an e-commerce store but a digital publication celebrating breakfast rituals and slow-living narratives.

### Brand Positioning
- **Aesthetic**: Premium editorial, rustic luxury, organic sophistication (inspired by *Flamingo Estate*, *Aesop*, and *Kinfolk*).
- **Core Value**: Quality over scale, authentic high-grade ingredients (real pandan leaves, organic eggs, fresh coconut milk), small-batch craftsmanship.
- **Narrative**: A nostalgic journey connecting Bangalore's slow mornings with the historical kopitiams of Singapore and Malaysia.

---

## 2. Core Business Model
Moh Kaya operates on a direct-to-consumer (D2C) e-commerce model, offering limited-run, freshly batched kaya spreads. Production operates in small, controlled batches to maintain pristine quality and fresh delivery.
- **Target Price Point**: Premium (reflecting small-batch craftsmanship and high ingredient cost).
- **Packaging**: 200g bespoke glass jars with minimalist, textured editorial labels.
- **Distribution**: Initial focus on Bengaluru (same-day/next-day local courier) with national shipping (air courier partners) across urban India.

---

## 3. Brand Pillars & Visual Direction
1. **Slow Mornings**: Connecting the breakfast spread to a ritual of pausing, savoring, and intentional living.
2. **Kopitiam Heritage**: Respectful celebration of Southeast Asian food heritage with modern Indian culinary cross-pollination (e.g., *Cardamom Kaya*, *Saffron Kaya*).
3. **Founder Storytelling**: Anokhi Dasgupta's personal journey, recipe exploration, and craftsmanship are central to the brand's credibility.
4. **Editorial Visuals**: Deep forest greens, caramel golds, soft creams, warm ivories, and organic pandan greens. Generous white space, premium editorial serifs, and high-fidelity, warm-toned food photography.

---

## 4. Brand Alignment & Non-Goals
### What Moh Kaya Is:
- A boutique, high-end food brand.
- An editorial-driven experience celebrating culinary narratives.
- A platform for slow-living advocates, premium food discoverers, and culinary enthusiasts.

### What Moh Kaya Is NOT:
- A generic Shopify store with massive discount banners.
- A bulk marketplace competing on pricing or discounts.
- A dropshipping website sourcing mass-manufactured spreads.

---

## 5. Strategic Project Governance

### Ownership
- **Brand & Content Owner**: Anokhi Dasgupta (Founder)
- **Product & Technical Architect**: Principal Software Architect / Lead Developer
- **SEO & Search Strategy Lead**: Senior SEO Architect

### Assumptions
1. Target consumers are willing to pay a premium for artisanal, preservative-free kaya jam with authentic ingredients.
2. High-speed, visual-first storytelling drives repeat conversions and brand loyalty.
3. Decoupled frontend hosting (Cloudflare Pages) delivers faster initial page loads (LCP) than traditional monolith WordPress, translating to higher conversion rates and improved SEO.

### Risks & Mitigations
- **Risk**: Kaya jam is preservative-free and has a limited shelf life (requires cold chain or rapid shipping).
  - *Mitigation*: Implementation of "Fresh Batch Updates" notifications and localized shipping tiers (Bengaluru hyper-local vs. national air).
- **Risk**: Complex headless setups can increase content editing overhead for the founder.
  - *Mitigation*: Maintain standard Gutenberg editor experience on `cms.mohkaya.com` with clean API mappings.

### Dependencies
- Stable REST API endpoints from Hostinger-hosted WordPress.
- Seamless Razorpay payment API response times for WooCommerce orders.
- Availability of raw ingredients (fresh pandan leaves, high-quality organic eggs).

### Future Considerations
- Transitioning to WPGraphQL if CPT volume grows.
- Introducing automated subscription orders for "Kaya Club members."
- Expanding into physically-branded breakfast pop-ups.
