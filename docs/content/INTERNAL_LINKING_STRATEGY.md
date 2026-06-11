# Internal Linking & Semantic SEO Strategy

This document details the internal linking guidelines and structure for the Moh Kaya storefront.

---

## 1. Internal Linking Strategy & Structure
Internal linking helps search engines understand the structure of the website and crawl content more efficiently. It also helps guide users from informational blog posts to product pages.

```mermaid
graph TD
    subgraph Topic Silo: Product Pages
        P_Pandan[Pandan Kaya Page] <--> P_Caramel[Caramel Kaya Page]
    end

    subgraph Topic Silo: Recipes
        R_Toast[Kaya Toast Recipe] -->|Contextual link| P_Pandan
        R_Cake[Kaya Roll Cake Recipe] -->|Contextual link| P_Caramel
    end

    subgraph Topic Silo: Journal
        J_PandanSourcing[Pandan Sourcing Story] -->|Contextual link| R_Toast
        J_PandanSourcing -->|Contextual link| P_Pandan
    end
```

---

## 2. Linking Rules & Contextual Anchors

### Product Page Links
- **Rule**: Product description sections link to relevant recipes.
  - *Example*: In the description for Pandan Kaya: *"Perfect for making traditional [Kaya Toast](/recipes/classic-kaya-toast)..."*

### Recipe Page Links
- **Rule**: Every recipe card includes a *Product Pairings* section that links directly to the recommended product page.
  - *Example*: In the Kaya Toast recipe card: *"Recommended spread: [Moh Kaya Pandan Classic](/product/pandan-kaya)..."*

### Anchor Text Rules
- **Avoid Generic Anchors**: Do not use generic anchor text like "click here" or "read more."
- **Use Descriptive Keywords**: Use descriptive keyword anchors to provide context for search engine crawlers.
  - *Correct*: *"Learn more about the history of [Singapore Kopitiam culture](/journal/singapore-kopitiam-culture)..."*
  - *Incorrect*: *"For more history, [click here](/journal/singapore-kopitiam-culture)..."*

---

## 3. Governance

### Ownership
- **Linking Structure Review & Optimization**: Senior SEO Architect
- **Content Formatting & Link Auditing**: Copywriter

### Assumptions
- Clear internal linking patterns keep users on the site longer, reducing bounce rates.
- Crawl paths are clean and easy for search engine crawlers to navigate.

### Risks & Mitigations
- **Risk**: Moving or renaming pages creates broken links (404 errors) across the site.
  - *Mitigation*: Run broken link audits (using tools like screaming frog) before every deployment and configure automated redirects for any changed URLs.
