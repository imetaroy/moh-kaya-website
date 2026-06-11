# WordPress Architecture & Custom CPT Integration

## 1. Headless WordPress Role
The WordPress installation at `cms.mohkaya.com` acts as the headless content engine. It has no user-facing theme frontend. Users visiting this domain are redirected to `mohkaya.com`.

```mermaid
graph LR
    Editor[Content Editor / Founder] -->|Edits in Gutenberg| WP[WordPress Admin]
    WP -->|Saves data| DB[(MySQL Database)]
    Astro[Astro Build Engine] -->|Fetches content via REST API| WP
    RankMath[RankMath Plugin] -->|Generates metadata| WP
    WP -->|Exposes REST API endpoints| Astro
```

---

## 2. Plugins & Extensions
To support the headless structure, we install a clean, minimal plugin list.

### Required Plugins
1. **Advanced Custom Fields (ACF Pro)**: Configures rich fields for recipes and product specifications.
2. **RankMath SEO**: Manages page descriptions, schemas, and indexing parameters.
3. **Redirection**: Redirects frontend requests from the WP subdomain to the Astro store.
4. **WP REST API Cache**: Caches API responses to reduce CPU load on Hostinger.
5. **WooCommerce REST API**: Core WooCommerce endpoints configured with secure API keys (Basic Auth over HTTPS) handled server-side in Astro.
6. **CPT UI (optional)**: Creates and manages Custom Post Types.

---

## 3. Custom Post Type Configuration & API Registration
To make CPTs available in the REST API, they are registered with `show_in_rest => true`.

### Example CPT Registration (`functions.php`)
```php
function register_mohkaya_custom_post_types() {
    register_post_type('recipe', array(
        'labels' => array(
            'name' => __('Recipes'),
            'singular_name' => __('Recipe')
        ),
        'public' => true,
        'has_archive' => false,
        'show_in_rest' => true, // Enables WordPress REST API exposure
        'rest_base' => 'recipes',
        'supports' => array('title', 'editor', 'thumbnail', 'excerpt'),
        'taxonomies' => array('recipe_category')
    ));
}
add_action('init', 'register_mohkaya_custom_post_types');
```

---

## 4. Headless SEO Strategy (RankMath Mapping)
RankMath meta tags must be exposed through the REST API so the Astro frontend can render them correctly.
- **REST Integration**: By default, RankMath exposes a `head_json` object in REST responses. This object contains all metadata, open graph tags, and twitter cards.
- **Astro Implementation**: The Astro layout component parses the `head_json` object and inserts the tags directly into the HTML `<head>`.

---

## 5. Architectural Governance

### Ownership
- **WordPress Codebase & Plugin Updates**: Lead WordPress Developer
- **SEO Configurations**: Senior SEO Architect

### Assumptions
- The standard Gutenberg editor is used for blog posting and recipe creation.
- The default WordPress theme is disabled or set to a blank canvas redirecting to the main site.

### Risks & Mitigations
- **Risk**: Core/plugin updates break custom REST API structures.
  - *Mitigation*: Run plugin updates in a local environment before pushing changes to production. Keep custom logic isolated inside a custom plugin, not the theme directory.

### Dependencies
- Hostinger server support for PHP 8.1+ and MySQL 8.0+.

### Future Considerations
- Transitioning to WPGraphQL to run more efficient queries as content scales.
