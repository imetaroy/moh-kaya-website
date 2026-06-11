# Branching Strategy & Release Lifecycle

This document defines the git branching model, branch naming rules, and deployment policies for the repository.

---

## 1. Git Branching Framework
We use a git branching model that separates development tasks from stable releases:

```mermaid
gitGraph
    commit id: "Initial Release"
    branch feature/variant-selector
    checkout feature/variant-selector
    commit id: "Create selector buttons"
    commit id: "Add tests"
    checkout main
    merge feature/variant-selector
    branch release/v1.0.0
    checkout release/v1.0.0
    commit id: "Bump version"
    checkout main
    merge release/v1.0.0
```

- **`main`**: The primary branch. It represents the active, stable state of the storefront. Direct pushes to this branch are blocked.
- **Feature Branches (`feature/description`)**: Used for developing new features. Spun off from `main` and merged back via pull requests.
- **Bugfix Branches (`bugfix/description`)**: Used for resolving bugs. Spun off from `main` and merged back.
- **Release Branches (`release/vX.Y.Z`)**: Used for preparing new site releases.

---

## 2. Release & Merging Rules
- **Direct Merges**: Merges to `main` require a successful build test and approval on the pull request.
- **Releases**: Tagged releases (e.g., `v1.0.0`) are created on GitHub to document launch states and changelogs.

---

## 3. Governance

### Ownership
- **Git Repository & Access Controls**: Lead DevOps Engineer
- **Release Verification**: Principal Software Architect

### Assumptions
- Developers fetch the latest changes from the remote repository before creating new branches to avoid merge conflicts.

### Risks & Mitigations
- **Risk**: Orphaned or long-lived feature branches become difficult to merge.
  - *Mitigation*: Delete feature branches automatically on GitHub once they are merged into the `main` branch.
