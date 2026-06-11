# Keyword Architecture & Search Intent Mapping

This document details the keyword architecture, user intent mappings, and targeted landing destinations for Moh Kaya.

---

## 1. Targeted Keyword Registry

Below is the list of priority keywords mapped by search intent and target pages.

| Target Keyword | Monthly Intent | Target Volume | Primary Destination | Competitor Target |
| :--- | :--- | :--- | :--- | :--- |
| **Kaya Jam India** | Transactional | High | `/shop` (Product Listing) | Imported brands |
| **Kaya Jam Bangalore**| Local / Intent | Medium | `/` (Homepage / Local shop) | Specialty Grocers |
| **Kaya Spread India** | Commercial | High | `/shop` (Product Listing) | Gourmet spreads |
| **Singapore Kaya** | Informational | Medium | `/what-is-kaya` (Info page) | Food Blogs |
| **Pandan Kaya** | Product / Spec | High | `/product/pandan-kaya` | Imported brands |
| **Coconut Egg Jam** | Informational | Medium | `/what-is-kaya` | Wikipedia / Food blogs|
| **Vegan Kaya** | Specialty | Medium | `/product/pandan-kaya` (Vegan toggle)| Organic brands |
| **Kaya Recipes** | Informational | High | `/recipes` (Cookbook Hub) | Recipe sites |
| **Kaya Toast Recipe** | Informational | High | `/recipes/classic-kaya-toast` | Recipe hubs |

---

## 2. Content Cluster Strategy (Topic Clusters)
To build search engine authority, content is organized into three hubs:

```mermaid
graph TD
    Hub[Core Topic Entity: Kaya Jam]
    
    Hub --> Cluster_Recipes[Cluster 1: How to use Kaya]
    Cluster_Recipes --> Rec_1[Kaya Toast Guide]
    Cluster_Recipes --> Rec_2[Baking with Kaya]
    
    Hub --> Cluster_Culture[Cluster 2: Kopitiam Heritage]
    Cluster_Culture --> Cul_1[History of Kopitiams]
    Cluster_Culture --> Cul_2[Breakfast Rituals]
    
    Hub --> Cluster_Ingredients[Cluster 3: Pure Ingredients]
    Cluster_Ingredients --> Ing_1[Sourcing Real Pandan]
    Cluster_Ingredients --> Ing_2[Benefits of Coconut Spreads]
```

---

## 3. Governance

### Ownership
- **Keyword Auditing & Strategy Updates**: Senior SEO Architect
- **Content Writing & Optimization**: Copywriter / Founder

### Assumptions
- Target consumers search for *Kaya Jam* specifically when looking for Southeast Asian coconut spreads.
- High-quality, informative content hubs help rank the commercial shop pages.

### Risks & Mitigations
- **Risk**: Targeting overly broad terms (like *breakfast spreads*) is too competitive and brings low-converting traffic.
  - *Mitigation*: Focus content on specific long-tail keywords (like *authentic pandan kaya jam India*) to capture high-intent buyers.
