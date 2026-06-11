# API Architecture & Integration Specifications

## 1. REST Endpoint Reference Catalog
The Astro storefront communicates with the WordPress and WooCommerce backends via the standard REST API. Below is the list of used endpoints.

| Domain/Scope | HTTP Method | Endpoint Path | Functionality |
| :--- | :--- | :--- | :--- |
| **WordPress Content**| `GET` | `/wp-json/wp/v2/posts` | Fetches standard blog posts (Journal) |
| **WordPress Recipes**| `GET` | `/wp-json/wp/v2/recipes` | Fetches custom recipe posts (CPT) |
| **WooCommerce Catalog**| `GET` | `/wp-json/wc/v3/products` | Lists all products & variations |
| **WooCommerce Detail** | `GET` | `/wp-json/wc/v3/products/<id>` | Retrieves specific product variant data |
| **WooCommerce Stock**| `GET` | `/wp-json/wc/v3/products/<id>/variations` | Checks live variation prices and stock |
| **Order Placement** | `POST` | `/wp-json/wc/v3/orders` | Creates a new order (Pending payment) |
| **Order Details** | `GET` | `/wp-json/wc/v3/orders/<id>` | Confirms order status on receipt page |
| **Reviews list** | `GET` | `/wp-json/wp/v2/reviews` | Fetches manual reviews CPT data |

---

## 2. Dynamic Payload Structures

### Product Endpoint Response Payload (Simplified Schema)
```json
{
  "id": 101,
  "name": "Caramel Kaya",
  "slug": "caramel-kaya",
  "price": "450",
  "stock_status": "instock",
  "attributes": [
    {
      "name": "pa_recipe_type",
      "options": ["Classic", "Vegan"]
    }
  ],
  "variations": [201, 202]
}
```

### Reviews CPT Endpoint Response Payload (Standard WP REST Format)
```json
[
  {
    "id": 12,
    "slug": "rahul-sharma-review",
    "title": { "rendered": "Rahul Sharma" },
    "acf": {
      "reviewer_name": "Rahul Sharma",
      "review_rating": 5,
      "review_text": "The Caramel Kaya is absolutely divine. Reminds me of Singapore mornings!",
      "review_date": "2026-05-15",
      "reviewer_photo_url": "https://lh3.googleusercontent.com/..."
    }
  }
]
```

---

## 3. Caching, Request Security & Error Handling

### API Caching Policy
- **Static Content**: Post, Journal, and Recipe GET requests are cached at the build server level. Build hooks trigger clear/rebuild events on WordPress publish events.
- **Dynamic Content**: Product stock status and price validations bypass static caching, querying the database directly with cache-busting URL parameters (e.g., `?nocache=1`).

### Authentication & API Security
- **Read Requests**: Open to the public without authorization.
- **Write Requests (Order Submissions)**: Handled using WooCommerce Application Keys (Consumer Key & Consumer Secret) sent over HTTPS headers. These requests are restricted via Cloudflare access policies.

### Error Resolution Procedures
- **502 Bad Gateway / Timeout**: The storefront shows fallback offline notifications, allowing the user to complete transactions later or contact support directly.
- **400 Bad Request (Out of Stock)**: If a customer attempts to purchase a variant that has gone out of stock, the system returns a validation error code, prompts the user, and updates the UI button to "Out of Stock."

---

## 4. Technical Governance

### Ownership
- **REST Custom API Customizations**: Senior WordPress Developer
- **API Payload Schemas & Enforcers**: Front-End Developer

### Assumptions
- SSL certificates remain active; unencrypted HTTP calls are rejected by security headers.
- Hostinger server allows cross-origin resource sharing (CORS) from the Astro domain.

### Risks & Mitigations
- **Risk**: Exposing WooCommerce credentials inside client-side JS bundles.
  - *Mitigation*: Never write WooCommerce keys in frontend Javascript. All order creation logic must be run server-side (Astro server endpoints or secure edge functions) to protect keys.

### Dependencies
- WooCommerce REST API configuration within the WordPress admin dashboard.
