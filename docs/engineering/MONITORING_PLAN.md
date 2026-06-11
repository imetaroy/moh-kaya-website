# Production Monitoring & Error Telemetry Plan

This document details the monitoring configurations, uptime tracking rules, and error reporting systems for the Moh Kaya web platform.

---

## 1. Monitoring Stack
We use a lightweight monitoring stack to track website uptime and capture application errors in real-time.

```mermaid
graph LR
    User([Customer Browser]) -->|Captures client-side errors| Sentry[Sentry Client Error Tracking]
    WP[WordPress Server] -->|Sends server-side errors| Sentry
    UptimeRobot[Uptime Monitoring Service] -->|Checks endpoint responses| LiveSite[mohkaya.com & cms.mohkaya.com]
    
    Sentry -->|Alert notifications| Slack[(Slack / Discord Channel)]
    UptimeRobot -->|Alert notifications| Slack
```

### 1.1 Uptime Monitoring (UptimeRobot)
- **Monitoring Scope**: Runs hourly checks on:
  - `https://mohkaya.com` (Target response: `200 OK`)
  - `https://cms.mohkaya.com/wp-json/wc/v3/products` (Target response: `200 OK`)
- **Notification Routing**: Alerts are sent to the dev team via Slack, Discord, or SMS if endpoints fail to respond.

### 1.2 Error Tracking (Sentry)
- **Client-Side Monitoring**: Captures JavaScript runtime errors occurring in user browsers, helping identify issues with the cart or checkout forms.
- **Server-Side Monitoring**: Captures PHP errors, database connection dropouts, or REST API failures occurring on the WordPress backend.

---

## 2. Alert Escalation Procedures
When an alert is triggered:
1. **Critical Outage (Checkout or Site Down)**:
   - *Target Response*: Immediate.
   - *Action*: Revert the latest git deployment or display a static maintenance page while the team resolves the issue.
2. **Minor Error (Layout styling issues or missing images)**:
   - *Target Response*: Resolved during standard business hours.
   - *Action*: Logged in the project issue tracker to be resolved in the next development sprint.

---

## 3. Governance

### Ownership
- **Production Monitors & Alerts Configurations**: Lead DevOps Engineer
- **Error Resolution & Code Debugging**: Web Development Team

### Assumptions
- Free or basic tiers of Sentry and UptimeRobot cover our monitoring needs.

### Risks & Mitigations
- **Risk**: Excessive logging from Sentry slows down storefront performance.
  - *Mitigation*: Configure Sentry's sampling rate to capture a percentage of sessions (e.g., `tracesSampleRate: 0.1` or 10%) instead of tracking every visit.
暗
