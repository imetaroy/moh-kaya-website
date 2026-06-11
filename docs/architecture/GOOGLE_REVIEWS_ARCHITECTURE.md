# Reviews Integration Strategy: Phase 1 Simplicity

To minimize complexity and cost for the Phase 1 launch, the platform bypasses the Google Places API integration. Instead, reviews are managed directly within the WordPress backend using a custom Reviews post type (`review`) and fetched via standard REST API endpoints.

---

## 1. Integration Design & Schema Flow
Instead of setting up dynamic API synchronization with Google Cloud, verified reviews are input manually by the administrator in the WordPress dashboard.

```mermaid
graph LR
    Founder[Founder / Admin] -->|Manually copies reviews| WP[WordPress CPT: review]
    WP -->|Saves to| DB[(MySQL Database)]
    Astro[Astro Build Engine] -->|Build time: GET /wp-json/wp/v2/reviews| WP
    Astro -->|Compiles| HTML[Static Review Cards]
```

### Advantages for Phase 1
- **Zero API Costs**: Bypasses Google Places API key setups and billing plans.
- **No Performance Bottlenecks**: Avoids dynamic API calls, network lag, or third-party javascript widgets.
- **Complete Editorial Control**: The founder can select, edit, and highlight the most impactful customer reviews.

---

## 2. Review CPT Structure & Fetching

### Custom Fields (ACF)
- `reviewer_name` (text)
- `review_rating` (number: 1 to 5)
- `review_text` (textarea)
- `review_date` (date)
- `reviewer_photo_url` (url)
- `is_featured` (boolean: to filter reviews shown on the Homepage)

### REST API Fetching
The Astro build process queries reviews via the standard endpoint:
```bash
GET /wp-json/wp/v2/reviews?per_page=10&orderby=menu_order&order=ASC
```
This data is used to generate static reviews cards at build time.

---

## 3. SEO Schema & Structured Data Integration
Reviews are still mapped to schema JSON-LD objects to display star ratings in search engine results.

### Aggregate Rating JSON-LD Schema Example
```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Moh Kaya",
  "image": "https://mohkaya.com/assets/logo.png",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Indiranagar",
    "addressLocality": "Bengaluru",
    "addressRegion": "KA",
    "postalCode": "560038",
    "addressCountry": "IN"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "142"
  }
}
```

---

## 4. Governance

### Ownership
- **Reviews Content Management**: Anokhi Dasgupta (Founder)
- **Reviews Component Layout**: Front-End Developer

### Assumptions
- Google Reviews are manually copied from the Google Business Profile.

### Risks & Mitigations
- **Risk**: Manual reviews display outdated statistics.
  - *Mitigation*: Schedule a monthly task to update the reviews catalog and aggregate rating value on the dashboard.

