# Performance Strategy: Speed Optimization & Assets Delivery

## 1. Speed Optimization Strategy
To consistently meet Lighthouse performance targets (95+), the storefront implements a strict optimization strategy covering image delivery, code execution, and hydration rules.

```mermaid
graph TD
    Raw_Image[Raw Brand Photography] -->|Process: astro:assets| Optimized[WebP / AVIF Formats]
    Optimized -->|Lazy Loading / Decoupled| Edge[Cloudflare CDN Distribution]
    
    Astro_JS[Astro JavaScript Modules] -->|Code Splitting| Dynamic[Hydrated Islands client:visible]
    Astro_JS -->|Zero JS by Default| Static[Static HTML Delivery]
```

---

## 2. Image Processing & Delivery Strategy
High-end food photography is central to the Moh Kaya brand but can impact loading speeds if not managed properly.

### File Format & Image Generation
- **Format**: Images are served in **AVIF** (supported by modern browsers) with a fallback to **WebP**. PNG and JPEG formats are used only if modern formats are not supported.
- **Processing**: Astro's native asset processor (`astro:assets`) optimizes, sizes, and compresses source images at build time.

### Loading & Responsive Image Rules
- **Above-the-Fold (Hero Section)**:
  - Preloaded using `<link rel="preload">` in the HTML head.
  - Rendered using responsive layout configurations:
    ```html
    <picture>
      <source srcset="/hero-mobile.avif" media="(max-width: 768px)" type="image/avif" />
      <source srcset="/hero-desktop.avif" media="(min-width: 769px)" type="image/avif" />
      <img src="/hero-fallback.jpg" alt="Moh Kaya Jam Jar" width="1200" height="800" loading="eager" />
    </picture>
    ```
- **Below-the-Fold Images**:
  - Configured with native browser lazy loading (`loading="lazy"`).
  - Configured with aspect-ratio tags to prevent layout shifts (CLS issues).

---

## 3. Script Loading & CSS Delivery

### Minimizing Client-Side JavaScript
- **Islands Hydration**: Hydration is isolated to active UI elements. Static components (header navigation, footers, blog texts) ship zero JavaScript to the client.
- **Selective Hydration Tags**:
  - `client:load`: Hydrates critical elements (e.g., cart drawer toggle).
  - `client:visible`: Hydrates elements only when they scroll into the viewport (e.g., variant selector, reviews carousel).

### Stylesheet Optimization
- **Tailwind Purge**: Astro builds purge unused utility classes, compiling all styles into a single, minified stylesheet.
- **Font Delivery**: Fonts are loaded locally or from Cloudflare's CDN. External font loading calls (like direct requests to Google Fonts) are avoided to eliminate DNS lookups.

---

## 4. Governance

### Ownership
- **Frontend Performance & Optimizations**: Senior Astro Engineer
- **Media Asset Quality & Optimization**: Brand Strategist / Founder

### Assumptions
- Modern user devices support WebP/AVIF image compression formats.
- The build server runtime has the required libraries (like sharp) installed to process image conversions.

### Risks & Mitigations
- **Risk**: Unoptimized high-resolution images uploaded directly to WordPress slow down API payload responses.
  - *Mitigation*: Enable automated image resizing and compression plugins (like Smush or Imagify) in WordPress to optimize images uploaded to the media library.

### Dependencies
- Node.js `sharp` library configured on the build system.
