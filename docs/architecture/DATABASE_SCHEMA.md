# Database Schema & Data Modeling: Moh Kaya Backend

## 1. WordPress Core Custom Post Types (CPT) Schema
The backend running on `cms.mohkaya.com` uses standard WordPress MySQL tables, extended with Custom Post Types and custom fields (Advanced Custom Fields - ACF) to store editorial assets.

```mermaid
erDiagram
    POSTS ||--o{ POSTMETA : contains
    POSTS {
        bigint ID PK
        varchar post_title
        varchar post_name "slug"
        longtext post_content
        varchar post_status
        varchar post_type "product | recipe | journal | review | faq"
    }
    POSTMETA {
        bigint meta_id PK
        bigint post_id FK
        varchar meta_key
        longtext meta_value
    }
    TERMS ||--o{ TERM_TAXONOMY : categorizes
    TERM_TAXONOMY ||--o{ TERM_RELATIONSHIPS : maps
    POSTS ||--o{ TERM_RELATIONSHIPS : tagged_with
```

---

## 2. Custom Data Models

### CPT: Recipes (`post_type: recipe`)
Stores recipes for the Cookbook section.
- **Custom Fields (ACF)**:
  - `prep_time` (text, e.g., "15 mins")
  - `cook_time` (text, e.g., "45 mins")
  - `total_time` (text)
  - `difficulty` (select: Easy, Medium, Advanced)
  - `servings` (number)
  - `ingredients` (repeater field: amount, unit, name)
  - `equipment` (repeater field: item_name)
  - `instructions` (repeater field: step_number, instruction_text, step_image)
  - `tips` (textarea)
  - `product_pairings` (post_object link to standard WooCommerce products)
  - `calories` (number)
- **Taxonomies**: `recipe_category` (Breakfast, Desserts, Drinks, Baking, Snacks).

### CPT: Journal (`post_type: journal`)
Stores long-form editorial stories.
- **Custom Fields (ACF)**:
  - `subtitle` (text)
  - `editorial_author` (text)
  - `drop_cap_enabled` (boolean)
  - `featured_pullquote` (textarea)
- **Taxonomies**: `journal_tag` (Founder Story, Kopitiam Culture, Ingredient Sourcing).

### CPT: Reviews (`post_type: review`)
Caches Google Reviews locally to ensure fast rendering.
- **Custom Fields (ACF)**:
  - `reviewer_name` (text)
  - `review_rating` (number: 1 to 5)
  - `review_text` (textarea)
  - `review_date` (date)
  - `reviewer_photo_url` (url)
  - `is_featured` (boolean)

---

## 3. WooCommerce Product & Variant Data Mapping
Standard WooCommerce tables store variable products and variants.

### Variable Product: `product`
- **Global Attribute**: `pa_recipe_type` (rendered as `Recipe Type`)
  - Terms: `classic`, `vegan`
- **Grouping Property**: `item_group_id` mapped via product custom field `_item_group_id` matching the parent slug (e.g., `caramel-kaya-200g`).
- **Variant Meta Data & Taxonomies**:
  - `_price` / `_regular_price` / `_sale_price` (stored per variation post)
  - `_stock_status` / `_stock` (monitored per variation post to enforce batch caps)
  - `_sku` (mapped to `CK-200G-CLASSIC`, `CK-200G-VEGAN`, etc.)
  - `_thumbnail_id` (variation-specific image mapping for Classic vs. Vegan jars)
  - **ACF Variation Fields**:
    - `ingredients` (textarea)
    - `nutrition_notes` (textarea or key-value array)
    - `shipping_eligibility` (boolean or shipping class ID)
    - `variant_description` (text field for distinct Merchant Center description)

---

## 4. Technical Governance

### Ownership
- **Database Architecture & Optimizations**: Database Administrator / Senior WordPress Developer
- **ACF Schema Sync**: Senior Frontend Developer

### Assumptions
- Advanced Custom Fields (ACF Pro) is active on the WordPress instance to manage the recipe structures.
- MySQL 8.0 is running on the Hostinger server environment.

### Risks & Mitigations
- **Risk**: Database query speeds decline as metadata grows in the standard WordPress `wp_postmeta` table.
  - *Mitigation*: Index critical fields and configure Redis caching to avoid direct database reads for recurrent API calls.

### Dependencies
- Custom Post Type UI (CPT UI) or custom PHP code inside a site utility plugin to register CPTs.
- ACF configuration files exported to JSON and checked into version control.

### Future Considerations
- Transitioning relational databases to managed MySQL services if traffic growth exceeds Hostinger shared limits.
