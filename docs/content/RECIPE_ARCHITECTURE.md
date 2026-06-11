# Recipes Cookbook: Architecture & Structured Schema

This document details the data structure, schema configuration, and user experience specifications for the Recipes Cookbook hub.

---

## 1. Recipe CPT Field Definitions
Recipes are registered as a Custom Post Type (`recipe`) and use Advanced Custom Fields (ACF) to store structured data.

| Field Name | Type | Value / Purpose |
| :--- | :--- | :--- |
| `prep_time` | Text | Preparation duration (e.g., "10 mins") |
| `cook_time` | Text | Cooking duration (e.g., "5 mins") |
| `difficulty` | Select | Options: Easy, Medium, Advanced |
| `servings` | Number | Number of servings |
| `ingredients` | Repeater | Fields: `name` (text), `amount` (text), `note` (text) |
| `instructions` | Repeater | Fields: `step_title` (text), `step_text` (textarea), `step_image` |
| `product_pairings` | Post Object | Links recipe pages to standard product listings |
| `nutrition_info` | Group | Sub-fields: Calories, Protein, Fats, Carbs |

---

## 2. Dynamic Schema & SEO Optimization
The storefront dynamically generates JSON-LD structures to help search engines index the recipe pages.

### JSON-LD Schema Format (Google Search compliant)
```json
{
  "@context": "https://schema.org",
  "@type": "Recipe",
  "name": "Classic Kaya Toast",
  "image": [
    "https://mohkaya.com/assets/recipes/toast.jpg"
  ],
  "author": {
    "@type": "Person",
    "name": "Anokhi Dasgupta"
  },
  "prepTime": "PT10M",
  "cookTime": "PT5M",
  "totalTime": "PT15M",
  "recipeYield": "2 servings",
  "recipeCategory": "Breakfast",
  "recipeCuisine": "Singaporean",
  "recipeIngredients": [
    "2 slices thick white bread",
    "15g salted butter",
    "2 tbsp Moh Kaya Pandan Classic"
  ],
  "recipeInstructions": [
    {
      "@type": "HowToStep",
      "text": "Toast the bread slices on a cast iron pan until golden brown and crispy."
    }
  ]
}
```

---

## 3. Custom Print Layout Styles
To ensure printouts are readable, we use CSS print overrides to hide headers, footers, and sidebars, displaying only the recipe card.

### CSS Print Rules (`src/styles/print.css`)
```css
@media print {
  header, footer, nav, .comments-section, .related-products-widget {
    display: none !important;
  }
  body {
    background: #ffffff !important;
    color: #000000 !important;
    font-size: 12pt;
  }
  .recipe-card-container {
    width: 100% !important;
    margin: 0 !important;
    box-shadow: none !important;
  }
}
```

---

## 4. Governance

### Ownership
- **Recipe Content & Culinary Standards**: Anokhi Dasgupta (Founder)
- **Recipe Page Structure & Print Templates**: Frontend Engineer

### Assumptions
- Recipes are designed to use Moh Kaya products, serving as a primary sales funnel.
- Modern browsers support native CSS print options.

### Risks & Mitigations
- **Risk**: Missing recipe metadata prevents search engines from displaying recipe cards in search results.
  - *Mitigation*: Configure the WordPress entry form to require prep times, ingredients, and instruction fields before a recipe can be published.
