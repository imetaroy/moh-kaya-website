# Security Architecture & API Security Protocols

## 1. Security Overview & PCI-DSS Compliance
Decoupled architectures naturally reduce the security risks of WordPress sites by hiding the admin backend from public traffic. Because Moh Kaya handles customer transactions, we implement strict security policies to protect user data and ensure PCI-DSS compliance.

```mermaid
graph TD
    subgraph Public Interface
        User([Customer Web Browser])
        Storefront[Astro Storefront]
    end

    subgraph CDN Security
        CF_WAF[Cloudflare WAF / Firewall]
    end

    subgraph Commerce Core
        WP_Backend[WooCommerce Backend cms.mohkaya.com]
    end

    User -->|Accesses Store| Storefront
    User -->|Sends Checkout Requests| CF_WAF
    CF_WAF -->|Validated Requests Only| WP_Backend
```

---

## 2. API Access Control & Security Settings

### WooCommerce API Key Security
- **Rule**: WooCommerce Application Keys (Consumer Key & Consumer Secret) are stored on the server side in Astro environment variables. They are never sent to or stored in client-side bundles.
- **Access Restrictions**: Backend orders are generated through Astro's server endpoints. Direct customer browsers cannot call WooCommerce order APIs.

### Cross-Origin Resource Sharing (CORS) Policy
- **Access Rules**: Hostinger's `.htaccess` file limits CORS requests to the WordPress REST API to authorized origins:
  ```apache
  Header set Access-Control-Allow-Origin "https://mohkaya.com"
  Header set Access-Control-Allow-Headers "Content-Type, Authorization"
  ```

### Cloudflare Web Application Firewall (WAF) Configurations
- **Access Protection**: Only the Astro storefront server and verified deploy webhooks can access the WordPress admin backend (`/wp-admin` and `/wp-login.php`). All other IP addresses are blocked or must pass a challenge page.
- **REST API Protection**: Limits requests to API paths `/wp-json/` to prevent automated scraping and brute-force attacks.

### PCI-DSS & Payment Security
- **Transaction Processing**: Credit card, UPI, and bank details are processed entirely within Razorpay's PCI-DSS compliant infrastructure using secure iframe integrations. The Moh Kaya server does not process or store payment details.
- **HTTPS Enforcement**: SSL certificates are enforced on all connections. Unencrypted HTTP requests are automatically redirected to HTTPS.

---

## 3. Governance

### Ownership
- **Security Protocols & Cloud Firewall Rules**: DevOps Engineer
- **Security Patch Updates**: WordPress Administrator

### Assumptions
- Razorpay maintains its active PCI-DSS Level 1 certification.
- The administrator uses strong passwords and enforces two-factor authentication (2FA) for access to the WordPress dashboard.

### Risks & Mitigations
- **Risk**: A developer accidentally includes api access keys in a frontend JavaScript bundle.
  - *Mitigation*: Configure build-step validation scripts that scan compiled code for API keys, blocking deployments if key patterns are detected.

### Dependencies
- Cloudflare active protection coverage.
