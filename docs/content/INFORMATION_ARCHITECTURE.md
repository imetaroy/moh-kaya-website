# Information Architecture & Site Map Taxonomy

This document outlines the site structure, navigation layouts, and footer organization for the storefront.

---

## 1. Site Map Hierarchy

```mermaid
graph TD
    Home[Homepage /]
    
    Home --> Shop[Shop /shop]
    Shop --> Product[Product Detail /product/:slug]
    
    Home --> Recipes[Recipes /recipes]
    Recipes --> RecipeDetail[Recipe Detail /recipes/:slug]
    
    Home --> Journal[Journal /journal]
    Journal --> JournalDetail[Journal Detail /journal/:slug]
    
    Home --> Brand[About /about]
    Brand --> Founder[Founder Story /about/founder]
    Brand --> KayaInfo[What is Kaya /about/what-is-kaya]
    
    Home --> Utility[Utility Pages]
    Utility --> FAQ[FAQs /faq]
    Utility --> Contact[Contact /contact]
    Utility --> Reviews[Reviews /reviews]
    Utility --> Legal[Legal Policies]
```

---

## 2. Navigation Taxonomy & Menus

### Header Navigation (Minimalist Editorial Design)
- **Shop**: Direct link to the product listing page.
- **Recipes**: Link to the Cookbook hub.
- **Journal**: Link to the brand story blog.
- **About**: Dropdown menu containing:
  - *Our Story*: Editorial history of the brand.
  - *Founder Note*: Message from Anokhi Dasgupta.
  - *What is Kaya?*: Informative educational guide.
- **Cart Toggle**: Activates the slide-out shopping cart drawer.

### Footer Structure (Organized by Columns)
1. **Column 1: The Spreads (Shop)**:
   - Links to single product detail pages (Pandan, Caramel, Cardamom, Mango, Saffron).
2. **Column 2: Heritage (Read)**:
   - Cookbook Archive, Journal Stories, What is Kaya?
3. **Column 3: Support (Help)**:
   - Shipping Policy, Return Policy, FAQ Page, Contact Form.
4. **Column 4: Updates (Newsletter)**:
   - Brief brand description and email sign-up field.

---

## 3. Governance

### Ownership
- **Site Navigation & Usability**: Senior UX Designer / Frontend Engineer
- **Legal Content & Policies**: Founder

### Assumptions
- A clean, uncluttered navigation menu keeps the focus on brand storytelling and product quality.
- Important utility and support links are easily accessible in the footer.

### Risks & Mitigations
- **Risk**: Too many subpages confuse users and cause page abandonment.
  - *Mitigation*: Group secondary info pages (like FAQs and policies) in the footer, keeping the main header navigation limited to 4 core items.
