# Brand Content Strategy & Editorial Guidelines

This document outlines the brand voice, copy guidelines, and content management workflows for Moh Kaya.

---

## 1. Brand Voice & Tone Directives
Moh Kaya’s content strategy is designed to make the website feel like a premium lifestyle publication rather than a generic e-commerce storefront.

- **Tone**: Warm, elegant, editorial, and informative.
- **Visuals**: Clean layout with generous white space and high-end, organic food photography (inspired by *Aesop* and *Kinfolk*).
- **Core Themes**:
  - *Slow Mornings*: Celebrating slow-living breakfast rituals.
  - *Heritage & Craft*: Educating customers about traditional cooking methods, premium ingredients, and the origins of Southeast Asian Kopitiam culture.

---

## 2. Content Sections: Cookbook vs. Journal

To keep the user experience clean, recipes and editorial articles are kept separate.

```mermaid
graph TD
    subgraph cms.mohkaya.com
        CPT_Recipes[CPT: Recipes]
        CPT_Journal[CPT: Journal]
    end

    CPT_Recipes -->|Pushed to| Web_Cookbook[Cookbook Hub: mohkaya.com/recipes]
    CPT_Journal -->|Pushed to| Web_Journal[Journal Hub: mohkaya.com/journal]
```

### 2.1 The Recipes Cookbook (`/recipes`)
- **Focus**: Clear step-by-step guides on using Kaya jam in various dishes.
- **Copy Structure**:
  - *Intro*: Briefly explains the history or inspiration of the dish.
  - *Details*: Clear prep times, servings, ingredients list, and step-by-step cooking steps.
  - *Pairings*: Lists specific Moh Kaya products that pair well with the dish.

### 2.2 The Journal (`/journal`)
- **Focus**: Editorial stories about the founder, ingredients, food culture, and breakfast rituals.
- **Copy Structure**:
  - *Format*: Long-form essays with large drop caps and pull quotes.
  - *Topics*: Sourcing high-quality pandan leaves, the history of kopitiams, and slow-morning routines.

---

## 3. Editorial Calendar Examples

### Cookbook Schedule
- *Week 1*: **The Perfect Kaya Toast** (Making traditional salted butter toast using Classic Pandan Kaya).
- *Week 2*: **Kaya-Filled Brioche Buns** (A baking recipe featuring Caramel Kaya).
- *Week 3*: **Pandan Kaya Latte** (A drink recipe using Pandan Kaya as a natural sweetener).

### Journal Schedule
- *Week 1*: **The Art of the Slow Morning** (Founder Anokhi Dasgupta share her morning breakfast routine).
- *Week 2*: **Sourcing Real Pandan in South India** (A story about locating organic pandan farms near Bangalore).
- *Week 3*: **A History of Singapore's Kopitiam Culture** (An editorial essay on how coffee shops became community hubs).

---

## 4. Governance

### Ownership
- **Content Director & Chief Writer**: Anokhi Dasgupta (Founder)
- **Editor & Formatting Coordinator**: Content Manager

### Assumptions
- The founder writes the core editorial pieces, maintaining the brand's authentic voice.
- High-quality professional brand photography is available for all calendar topics.

### Risks & Mitigations
- **Risk**: Content writing takes too much time, leading to inconsistent blog updates.
  - *Mitigation*: Focus on quality over quantity. Limit updates to one recipe and one journal post per month, prioritizing depth and SEO optimization over frequency.
