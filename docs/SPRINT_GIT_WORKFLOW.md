# Sprint 1 — Git Workflow Guide

## Victora Technology — Marketing Website Foundation

---

## Step 1: Make Sure You're on the Latest Main Branch

Open the VS Code terminal and switch to main:

```bash
git checkout main
```

Pull the latest changes:

```bash
git pull origin main
```

Expected output:

```
Already up to date.
```

Verify you are on the correct branch:

```bash
git branch
```

Expected output:

```
* main
```

---

## Step 2: Create the Sprint 1 Branch

```bash
git checkout -b feature/marketing-website-foundation
```

Expected output:

```
Switched to a new branch 'feature/marketing-website-foundation'
```

Verify:

```bash
git branch
```

Expected output:

```
* feature/marketing-website-foundation
  main
```

---

## Step 3: Push the Branch to GitHub

```bash
git push -u origin feature/marketing-website-foundation
```

Expected output:

```
branch 'feature/marketing-website-foundation' set up to track 'origin/feature/marketing-website-foundation'
```

---

## Step 4: Verify on GitHub

1. Go to your repository on GitHub
2. Click the **branch dropdown** (currently showing `main`)
3. You should now see both branches:

```
main
feature/marketing-website-foundation
```

---

## Step 5: Link Branch to Sprint 1 Work

In your **GitHub Project → Sprint 1**, move stories into the correct column as you start them.

> ⚠️ Do not move all six stories at once.

The correct flow is:

```
Backlog → Ready → Sprint → In Progress → Code Review → Testing  → Done
```

**Start with:**

- US1 – Hero Section

**Full Sprint 1 story list:**

| #   | User Story         |
| --- | ------------------ |
| US1 | Hero Section       |
| US2 | Problems We Solve  |
| US3 | Services Section   |
| US4 | Case Studies       |
| US5 | How We Work        |
| US6 | Audit Request Form |

---

## Step 6: Commit Per User Story

Make one commit per user story to keep a clean, professional commit history.

**US1 — Hero Section:**

```bash
git add .
git commit -m "feat(us1): implement hero section"
git push
```

**US2 — Problems We Solve:**

```bash
git add .
git commit -m "feat(us2): add problems we solve section"
git push
```

**US3 — Services Section:**

```bash
git add .
git commit -m "feat(us3): implement services section"
git push
```

**US4 — Case Studies:**

```bash
git add .
git commit -m "feat(us4): add case studies / proof section"
git push
```

**US5 — How We Work:**

```bash
git add .
git commit -m "feat(us5): build process / how we work section"
git push
```

**US6 — Audit Request Form:**

```bash
git add .
git commit -m "feat(us6): implement audit request form"
git push
```

---

## Step 7: Complete Sprint 1

Once all six user stories are finished, verify the working tree is clean:

```bash
git status
```

Expected output:

```
nothing to commit, working tree clean
```

Push any final changes:

```bash
git push
```

---

## Step 8: Create Pull Request

On GitHub, open a Pull Request from:

```
feature/marketing-website-foundation → main
```

**PR Title:**

```
Sprint 1 - Marketing Website Foundation
```

**PR Description:**

```
Implements Sprint 1 deliverables:

- US1 Hero Section
- US2 Problems We Solve
- US3 Services Section
- US4 Case Studies
- US5 How We Work
- US6 Audit Request Form

Release Target: v1.0.0
```

---

## Step 9: Merge and Release

Once the CI pipeline and Netlify deployment checks pass:

1. **Merge the Pull Request** into `main`
2. **Create a GitHub Release:**

| Field | Value                          |
| ----- | ------------------------------ |
| Tag   | `v1.0.0`                       |
| Title | `Marketing Website Foundation` |

---

## ✅ Sprint 1 Complete

At this point you will have:

- A production-ready marketing website live on Netlify
- A clean commit history with one commit per user story
- A tagged release `v1.0.0` on GitHub
- All Sprint 1 stories moved to **Done**

**Next:** Sprint 2 — Backend Foundation (US7–US10: Django project, Lead Model, Lead API, Admin Dashboard)
