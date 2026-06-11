# E-commerce Event Tracking Implementations

This document provides JavaScript code snippets for tracking e-commerce events on the storefront.

---

## 1. Tracking Implementations

### 1.1 Initializing the Data Layer (`<head>` Script)
```html
<script is:inline>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX', { 'anonymize_ip': true });
</script>
```

### 1.2 Track Product Variant Selector Click (`select_item`)
```javascript
function trackVariantSelection(productName, variantName, price) {
  window.dataLayer.push({
    event: "select_item",
    ecommerce: {
      item_list_name: "Product Detail View",
      items: [{
        item_name: productName,
        item_variant: variantName,
        price: parseFloat(price),
        quantity: 1
      }]
    }
  });
}
```

### 1.3 Track Add to Cart Action (`add_to_cart`)
```javascript
function trackAddToCart(productName, variantName, price, quantity) {
  window.dataLayer.push({
    event: "add_to_cart",
    ecommerce: {
      items: [{
        item_name: productName,
        item_variant: variantName,
        price: parseFloat(price),
        quantity: parseInt(quantity)
      }]
    }
  });
}
```

### 1.4 Track Recipe Pairing Click (`select_content`)
```javascript
function trackRecipePairingClick(recipeSlug, pairedProductSku) {
  window.dataLayer.push({
    event: "select_content",
    content_type: "recipe_product_pairing",
    item_id: pairedProductSku,
    recipe_origin: recipeSlug
  });
}
```

---

## 2. Event Dispatching Rules
- **Astro Integration**: Scripts are bundled within Astro components using custom inline handlers or reactive state hooks.
- **Verification**: Events are verified using Google Tag Assistant (Chrome Extension) during the staging phase to confirm payloads map correctly to parameters.

---

## 3. Governance

### Ownership
- **Telemetry Integrations & Script Maintenance**: Front-End Developer
- **Conversion Audit Reviews**: Principal Product Manager

### Assumptions
- The Google tag library (`gtag.js`) is loaded before user interactions trigger events.

### Risks & Mitigations
- **Risk**: Double-counting purchase events on checkout refresh.
  - *Mitigation*: Store the transaction ID in `sessionStorage` once a purchase completes. Before triggering a purchase event, check if the transaction ID already exists in storage; if it does, block the duplicate call.
