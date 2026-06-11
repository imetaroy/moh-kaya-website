# CI/CD Deployment Workflows & Pipeline Configurations

This document outlines the automated build, test, and deployment configurations for the Moh Kaya storefront.

---

## 1. Pipeline Automation Workflow
We use **GitHub Actions** to run code formatting and build validation checks on all pull requests. Actual site deployment is managed automatically by **Cloudflare Pages**.

```mermaid
graph TD
    PR[Pull Request Created] -->|Trigger| CI[GitHub Action: CI Lint & Build]
    CI -->|Success| Merge[PR Merged to main]
    Merge -->|Trigger| CF_Deploy[Cloudflare Pages: Build & Deploy]
    CF_Deploy -->|Live Site| Prod[mohkaya.com]
```

---

## 2. GitHub Actions CI Configuration (`.github/workflows/ci.yml`)

The YAML file below defines the continuous integration workflow run on pull requests:

```yaml
name: Continuous Integration

on:
  pull_request:
    branches: [ main ]

jobs:
  lint-and-build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Code
        uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: 18
          cache: 'npm'

      - name: Install Dependencies
        run: npm ci

      - name: Lint Code
        run: npm run lint

      - name: Verify Build
        run: npm run build
        env:
          PUBLIC_WORDPRESS_API_URL: https://cms.mohkaya.com/wp-json
```

---

## 3. Deployment Keys & Security
- **Cloudflare Integration**: Cloudflare Pages connects directly to the GitHub repository. It listens for merge events on `main` to trigger production deployments.
- **Keys and Secrets**: API keys (such as WooCommerce keys) are configured in the Cloudflare Pages dashboard settings, keeping them secure and out of the public git repository.

---

## 4. Governance

### Ownership
- **CI/CD Build Pipelines & Secrets**: Lead DevOps Engineer
- **GitHub Workflow Files**: Web Developer

### Assumptions
- GitHub Actions runners are available and accessible for pull request builds.

### Risks & Mitigations
- **Risk**: A broken build is merged to `main`, taking down the live website.
  - *Mitigation*: Configure branch protection rules on GitHub to block merges if the CI build checks fail.
