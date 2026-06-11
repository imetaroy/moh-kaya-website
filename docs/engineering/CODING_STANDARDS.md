# Software Development & Coding Standards

This document outlines the language style guides, linting configurations, and commit standards for the project.

---

## 1. Development Standards & Technologies
- **TypeScript**: Enforce strict type checking (`strict: true` in `tsconfig.json`). Avoid using `any` types.
- **Astro**: Use native Astro components for static layouts, keeping server-side scripts in frontmatter blocks separate from rendering templates.
- **Tailwind CSS**: Use Tailwind classes for all styling. Avoid using inline `style` tags or custom classes unless necessary.

---

## 2. Formatting & Code Quality Tools

### Linter & Code Style
- **Tools**: **ESLint** with Astro rules, and **Prettier** for code formatting.
- **Prettier Settings**:
  ```json
  {
    "semi": true,
    "singleQuote": true,
    "tabWidth": 2,
    "trailingComma": "none",
    "printWidth": 100
  }
  ```

### Code Formatting Example (Astro Frontmatter + Template)
```astro
---
// In-file TypeScript frontmatter script
import Header from '@components/Header.astro';
import { getProductDetails } from '@utils/api';

interface Props {
  slug: string;
}

const { slug } = Astro.props;
const product = await getProductDetails(slug);
---

<main class="bg-warm-ivory text-soot-black min-h-screen">
  <Header />
  <section class="max-w-6xl mx-auto px-6 py-12">
    <h1 class="text-display font-serif text-forest-green">{product.name}</h1>
  </section>
</main>
```

---

## 3. Git Commit Standards
We use standard Git commit guidelines:
- **`feat:`**: A new feature (e.g., `feat: integrate variant selector`).
- **`fix:`**: A bug fix (e.g., `fix: resolve cart image loading`).
- **`docs:`**: Documentation changes (e.g., `docs: update deployment steps`).
- **`refactor:`**: Code improvements that do not change behavior (e.g., `refactor: clean up API utils`).

---

## 4. Governance

### Ownership
- **Linter Configs & Coding Rules**: Principal Software Architect
- **Code Reviews**: Lead Engineer

### Assumptions
- Developers run formatting checks locally before pushing code changes.

### Risks & Mitigations
- **Risk**: Inconsistent code styles slip through code reviews.
  - *Mitigation*: Set up GitHub Actions to run ESLint and Prettier checks automatically on every pull request, blocking merges if errors are found.
