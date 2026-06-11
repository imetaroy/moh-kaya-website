# Developer Contribution Guide & Workspace Setup

This guide helps developers set up their local environment and submit code changes to the Moh Kaya repository.

---

## 1. Local Workspace Configuration
To set up the development environment locally:

### 1.1 Prerequisites
- **Node.js**: Version 18.0.0 or higher.
- **Package Manager**: npm (v9 or higher).

### 1.2 Local Setup Steps
1. Clone the GitHub repository:
   ```bash
   git clone git@github.com:mohkaya/moh-kaya-headless-wp.git
   ```
2. Install project dependencies:
   ```bash
   npm install
   ```
3. Set up your environment variables:
   - Copy `.env.example` to `.env` and fill in the required keys:
     ```env
     PUBLIC_WORDPRESS_API_URL=https://cms.mohkaya.com/wp-json
     WOOCOMMERCE_CONSUMER_KEY=ck_xxxxxxxxxxxxxxxxxxxx
     WOOCOMMERCE_CONSUMER_SECRET=cs_xxxxxxxxxxxxxxxxxxxx
     ```
4. Start the local development server:
   ```bash
   npm run dev
   ```
   *The storefront will load at: `http://localhost:4321`.*

---

## 2. Pull Request & Review Process

### 2.1 Branching Rules
- All new features and bug fixes must be developed in branch names that follow these patterns: `feature/name` or `bugfix/name`.
- Direct pushes to the `main` branch are blocked.

### 2.2 Pull Request Steps
1. Push your changes to your branch on GitHub.
2. Open a Pull Request (PR) targeting the `main` branch.
3. Complete the PR template, listing the features added and testing steps completed.
4. Ensure all automated CI/CD tests (linting, build verification) pass.
5. Get approval from at least one reviewer before merging the PR.

---

## 3. Governance

### Ownership
- **Contribution Policy maintenance**: Technical Program Manager / Tech Lead
- **Environment configurations**: DevOps Engineer

### Assumptions
- Developers have basic git and command-line experience.

### Risks & Mitigations
- **Risk**: Local changes don't work in the production environment.
  - *Mitigation*: Ensure the build command (`npm run build`) runs successfully locally before opening a pull request.
