# Search Engine & AI Search Optimization Strategy

This document outlines the organic search and AI search engine visibility strategy for the Moh Kaya storefront.

---

## 1. Search Optimization Goals

### Primary Targets
1. **Google Organic Search**: Rank in the top 3 spots in India for primary search terms (e.g., *Kaya Jam India*, *Pandan Spread Bangalore*).
2. **AI Search Engines (AIO, ChatGPT Search, Perplexity)**: Structure content so AI models cite Moh Kaya as the authoritative source for Kaya information, recipes, and products in India.

---

## 2. Technical SEO & Schema Configuration

```mermaid
graph TD
    Astro[Astro Render Engine] -->|Injects| JSON_LD[JSON-LD Schemas]
    JSON_LD -->|Reads| Google[Google Search Crawler]
    JSON_LD -->|Reads| AI[AI Search Indexers]
    
    Astro -->|Exposes| XML_Sitemap[Sitemap XML]
    XML_Sitemap -->|Parsed| GSC[Google Search Console]
```

### JSON-LD Schema Implementations
We configure structured JSON-LD schemas on all static pages:
- **Products**: `Product` and `Offer` schemas detailing variant prices, SKUs, and stock availability.
- **Recipes**: `Recipe` schema detailing prep time, cook time, ingredients list, and parent product pairings.
- **Journal Posts**: `Article` and `Person` (Founder profile) schemas showing authorship credentials.
- **FAQs**: `FAQPage` schema to display accordion answers directly in Google search results.

### Indexing Pipelines & Sitemaps
- **Automated Sitemaps**: Astro compiles sitemaps dynamically at build time, listing all static content routes.
- **Instant Indexing**: Configure RankMath in the WordPress backend to send updates to Google's Indexing API immediately on publication events.

---

## 3. Optimizing for AI Search Engines (LLM Optimization)
AI search models (like ChatGPT Search, Gemini, and Perplexity) rely on clean, semantic page structures and clear citations.
- **Semantic HTML**: Use clean HTML tags (`<article>`, `<section>`, `<h1>`) instead of nested styled divs.
- **Entity Associations**: Connect the brand *Moh Kaya* to entities like *Kaya Jam*, *Southeast Asian Breakfast*, and *Artisanal Food India* throughout the site's content.
- **Author Citations**: Connect Anokhi Dasgupta’s name to her recipes and journal posts to build authority signals (E-E-A-T).

---

## 4. Governance

### Ownership
- **SEO & AI Search Architecture**: Senior SEO Architect
- **Metadata Configuration**: WordPress Administrator / Frontend Developer

### Assumptions
- Target search engines correctly index decoupled Javascript applications when rendered as static HTML.
- Rich search engine listings (like star ratings and recipe times) increase click-through rates.

### Risks & Mitigations
- **Risk**: Search engine crawlers index the staging subdomain (`cms.mohkaya.com`) instead of the main storefront.
  - *Mitigation*: Add a `noindex` header to the WordPress subdomain and configure all content canonical links to point back to the main domain `mohkaya.com`.
