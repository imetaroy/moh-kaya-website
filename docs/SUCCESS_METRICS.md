# Success Metrics & Performance Targets: Moh Kaya

## 1. Technical Performance Targets (Core Web Vitals)
Moh Kaya’s website performance is directly tied to user experience, search engine rankings, and conversion rates. We enforce stringent, non-negotiable performance targets.

### Lighthouse Score Benchmarks
- **Performance**: 95+ (Desktop & Mobile)
- **Accessibility**: 100
- **Best Practices**: 100
- **SEO**: 100

### Core Web Vitals Targets
- **Largest Contentful Paint (LCP)**: < 2.0s (Ensures hero images load immediately)
- **Interaction to Next Paint (INP)**: < 200ms (Replaces First Input Delay; ensures variant selectors and carts respond instantly)
- **Cumulative Layout Shift (CLS)**: < 0.05 (Zero jumping of elements during asynchronous API loads)
- **Time to First Byte (TTFB)**: < 300ms (Ensures backend Cloudflare Edge / Astro response is rapid)

---

## 2. Business Key Performance Indicators (KPIs)
To monitor the success of the storefront, content moat, and e-commerce growth, the following metrics will be tracked monthly.

| Category | Indicator | Target (Year 1) | Measurement Method |
| :--- | :--- | :--- | :--- |
| **E-commerce** | Conversion Rate | 2.5% - 3.5% | GA4 / WooCommerce Purchase Events |
| **Loyalty** | Repeat Customer Rate | 25% | WooCommerce Order Records (billing email matches) |
| **Email Growth**| Newsletter Signup Rate| 5% of total traffic | Mailchimp / Newsletter API Logs |
| **SEO Authority**| Organic Search Traffic| 10,000+ monthly visits | Google Search Console |
| **Search Position**| Keyword Standings | Top 3 nationally for primary keywords | Semrush / GSC |
| **AI Visibility**| LLM Brand Citation | Included in Perplexity / ChatGPT Search recipes | Manual prompts & third-party AI trackers |

---

## 3. Analytics & UX Observation Suite
To capture and debug user behavior without bottlenecking performance, the analytics architecture utilizes lightweight script integrations.

### Google Analytics 4 (GA4)
- **Implementation**: Loaded asynchronously via Cloudflare Zaraz or lightweight script wrapper.
- **Tracked Events**:
  - `view_item` (when checking product variants)
  - `add_to_cart` (cart additions)
  - `begin_checkout` (entering cart checkout flow)
  - `purchase` (successful Razorpay confirmation)

### Microsoft Clarity
- **Implementation**: Integrated for session recording and heatmaps to detect layout friction on mobile devices.
- **Metrics Tracked**: Rage clicks, dead clicks, scrolling depth on long editorial recipe pages.

---

## 4. Governance & Continuous Optimization

### Ownership
- **Core Web Vitals & Technical Metrics**: Principal Software Architect / DevOps Engineer
- **Business KPIs & Marketing Analytics**: Anokhi Dasgupta (Founder)

### Assumptions
1. High Lighthouse scores are achievable by leveraging Astro’s static generation for editorial pages and selective hydration for commerce elements.
2. Improved performance translates to a 10-15% increase in conversion rates compared to legacy monolithic WordPress stores.

### Risks & Mitigations
- **Risk**: External analytics scripts (GA4, Clarity) slow down the page, dropping Lighthouse scores.
  - *Mitigation*: Delay loading of non-critical analytical trackers until after the first user interaction (scroll or click) or offload via Cloudflare Zaraz.

### Dependencies
- Cloudflare Pages CDN setup to serve cached assets at the edge.
- Correct event triggers fired from the Astro frontend to GA4.

### Future Considerations
- Introducing real-user monitoring (RUM) tools once traffic exceeds 50,000 unique monthly visitors.
- Setting up automated Lighthouse auditing via CI/CD pipelines (GitHub Actions) to prevent performance regressions.
