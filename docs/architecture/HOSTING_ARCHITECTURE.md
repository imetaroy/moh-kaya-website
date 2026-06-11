# Hosting Architecture & Subdomain Infrastructure

## 1. Hosting Ecosystem & Domain Layout
Moh Kaya uses a hybrid, multi-provider hosting topology designed to minimize costs while maximizing site speed. The system divides content hosting and site delivery between Hostinger and Cloudflare.

```mermaid
graph TD
    Domain[mohkaya.com DNS Zone] -->|CNAME / Apex Redirection| Cloudflare[Cloudflare Pages Edge CDN]
    Domain -->|A Record / cms Subdomain| Hostinger[Hostinger Shared Apache/PHP]
    
    Cloudflare -->|Serves| Storefront[mohkaya.com Storefront]
    Hostinger -->|Serves| Admin[cms.mohkaya.com Admin Backend]
```

### DNS Zone Configurations
- **Domain Registrar**: Hostinger (or third-party like Namecheap/GoDaddy).
- **DNS Authority**: Nameservers delegated to Cloudflare to enable global caching and protection.

| Record Type | Host / Name | Target Value | Purpose |
| :--- | :--- | :--- | :--- |
| **CNAME** | `@` (Apex) | `mohkaya.pages.dev` | Points base domain to Cloudflare Pages |
| **CNAME** | `www` | `mohkaya.pages.dev` | Handles www traffic redirects |
| **A Record** | `cms` | `195.179.x.x` (Hostinger IP) | Directs CMS traffic to Hostinger |
| **TXT** | `@` | `v=spf1 include:_spf.mail...` | Email validation settings |

---

## 2. Infrastructure Platform Profiles

### Storefront Hosting: Cloudflare Pages
- **Environment**: Decoupled, serverless global edge execution network.
- **Integration**: Direct integration with the GitHub project repository.
- **SSL**: Automated SSL certificates generated and renewed by Cloudflare.
- **Asset Caching**: Static HTML, CSS, JavaScript, and compiled media are distributed globally, ensuring low loading times across India.

### Commerce & CMS Backend: Hostinger Premium Shared Hosting
- **Environment**: Shared Linux Hosting (Litespeed Web Server, PHP 8.1+, MySQL Database).
- **Subdomain Routing**: Configured to serve requests only on `cms.mohkaya.com`.
- **Media Assets Storage**: High-resolution editorial media is stored in Hostinger’s SSD storage, optimized, and served through a CDN (Cloudflare or Jetpack Image CDN).

---

## 3. Hosting Infrastructure Governance

### Ownership
- **Hosting & DNS Administrator**: DevOps Engineer
- **Media Asset Storage Management**: WordPress Administrator / Founder

### Assumptions
- The free tier of Cloudflare Pages provides sufficient build minutes and bandwidth for current needs.
- Hostinger Premium plans maintain basic system resource limits without dropping MySQL connections under baseline traffic.

### Risks & Mitigations
- **Risk**: Dynamic content requests (like checkout) fail because the Hostinger server is slow or offline.
  - *Mitigation*: Enable Cloudflare's "Always Online" crawling features and set up custom error pages in Astro to guide users to alternative contact channels if the backend drops.

### Dependencies
- Access to domain registrar DNS panel to update nameservers to Cloudflare.
- Active Hostinger Web panel credentials.

### Future Considerations
- If database traffic exceeds limits, migrate the WordPress backend to a managed VPS or dedicated server on Hostinger, keeping the frontend on Cloudflare Pages.
