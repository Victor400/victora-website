# Victora Technology Development Workflow

**Version:** 2.0
**Status:** Active
**Owner:** Victora Software Technology Ltd
**Last Updated:** June 2026

---

# Purpose

This document defines the official software engineering workflow used to design, develop, test, document, release, and maintain the Victora Technology platform.

It provides a consistent process that supports:

- Agile delivery
- High software quality
- Traceable development
- Continuous documentation
- Scalable architecture
- Professional release management

All development should follow this workflow.

---

# 1. Product Planning

Every feature begins as a GitHub Issue written as a User Story.

User Stories are organised into:

- Epics
- Releases
- Sprints
- GitHub Projects

Current Product Roadmap

| Epic    | Description                             |
| ------- | --------------------------------------- |
| Epic 1  | Marketing Website                       |
| Epic 2  | Backend Foundation                      |
| Epic 3  | System Integration                      |
| Epic 4  | Lead Qualification                      |
| Epic 5  | CRM Dashboard                           |
| Epic 6  | Email Automation                        |
| Epic 7  | Sales Pipeline & Opportunity Management |
| Epic 8  | Proposal Management                     |
| Epic 9  | Client Onboarding                       |
| Epic 10 | Analytics                               |
| Epic 11 | AI Features                             |
| Epic 12 | Multi-Tenant SaaS Platform              |

---

# 2. Sprint Workflow

## Product Backlog

All ideas, improvements, defects and enhancements begin in the **Backlog**.

Every issue should include:

- User Story
- Business Value
- Acceptance Criteria
- Epic
- Labels
- Priority

---

## Ready

Before work can begin, a story moves into the **Ready** column.

Stories in Ready must have:

- Acceptance Criteria completed
- Dependencies identified
- Business value understood
- Technical approach agreed
- Estimated effort (optional)

Only stories in **Ready** may enter a Sprint.

---

## Sprint Planning

At the beginning of each sprint, the Product Owner selects stories from the Ready column.

Only work that can realistically be completed during the sprint should be committed.

Example:

### Sprint 5

- US4.5 — Free Website & System Audit Landing Page
- US4.5.1 — Technology Review Rebranding
- US4.5.2 — Lead Magnet Optimisation
- US4.5.3 — Client Conversion Funnel
- US5.0 — CRM Navigation Experience

Sprint Goal:

Deliver the next evolution of Victora CRM by improving lead conversion and introducing a dedicated authenticated CRM experience.

---

# 3. GitHub Project Workflow

All development follows the GitHub Project board.

```text
Backlog
    ↓
Ready
    ↓
Sprint
    ↓
In Progress
    ↓
Code Review
    ↓
Testing
    ↓
Done
    ↓
Release
```

---

## Column Definitions

### Backlog

Ideas awaiting refinement.

### Ready

Fully refined stories ready for sprint planning.

### Sprint

Stories committed to the current sprint.

Sprint scope should remain stable once the sprint begins.

### In Progress

Development actively taking place.

Work in Progress should be kept to a minimum.

### Code Review

Implementation completed and awaiting review.

Requirements:

- Code review completed
- Coding standards followed
- Documentation updated

### Testing

Feature undergoing verification.

Validation includes:

- Functional testing
- Responsive testing
- Manual QA
- Integration validation

### Done

Acceptance Criteria satisfied.

Feature ready for release.

### Release

Feature included in an official GitHub Release.

---

# 4. Sprint Completion

At the end of every sprint:

Completed work

- moves to Done
- is included in the Sprint Release
- receives Release Notes
- updates CHANGELOG.md
- updates Sprint Documentation
- updates Product Documentation

Incomplete work

- returns to Ready
- is reviewed during the next Sprint Planning session
- is not automatically carried into the next sprint

This ensures sprint commitments remain realistic while maintaining planning flexibility.

---

# 5. Branching Strategy

## Main Branch

```
main
```

Purpose:

Production-ready code only.

No direct commits should be made to `main`.

---

## Feature Branches

Every sprint or feature is developed in its own branch.

Examples:

```
feature/marketing-website-foundation

feature/backend-foundation

feature/crm-dashboard

feature/sales-pipeline

feature/proposal-generator

feature/client-onboarding

feature/analytics

feature/ai-platform
```

---

# 6. Creating a Feature Branch

## Step 1

```bash
git checkout main
```

---

## Step 2

```bash
git pull origin main
```

---

## Step 3

```bash
git checkout -b feature/<feature-name>
```

Example

```bash
git checkout -b feature/crm-dashboard
```

---

## Step 4

```bash
git push -u origin feature/crm-dashboard
```

---

## Step 5

Verify the branch exists on GitHub.

---

# 7. Development Process

Develop one User Story at a time.

Recommended flow

```
Select Story

↓

Implement Feature

↓

Run Local Validation

↓

Update Documentation

↓

Commit Changes

↓

Push Branch

↓

Open Pull Request
```

Avoid working on multiple unrelated stories simultaneously.

---

# 8. Commit Strategy

Follow Conventional Commits.

Examples

```text
feat(crm): implement dashboard metrics

feat(leads): add lead scoring engine

feat(pipeline): build opportunity tracker

fix(api): resolve lead filtering issue

docs(sprint): update sprint documentation

refactor(auth): simplify authentication flow

test(api): add dashboard endpoint tests
```

---

# 9. Local Quality Validation

Before every push:

Run lint

```bash
npm run lint
```

Run formatting

```bash
npm run format
```

Run production build

```bash
npm run build
```

Run backend tests (where applicable)

```bash
python manage.py test
```

All commands should pass before committing.

---

# 10. Continuous Integration

Every Pull Request triggers automated validation.

Pipeline includes:

- Linting
- Formatting
- Build validation
- Dependency installation
- Future automated testing

No Pull Request should be merged if the pipeline fails.

---

# 11. Pull Request Workflow

When sprint work is complete:

Create Pull Request

```
feature/<feature>

↓

main
```

---

## Pull Request Title

Example

```
Sprint 5 — CRM Navigation Experience
```

---

## Pull Request Description

Include:

- User Stories implemented
- Acceptance Criteria completed
- Documentation updated
- Release version
- Screenshots (if applicable)

---

# 12. Merge Criteria

A Pull Request may only be merged when:

- Acceptance Criteria satisfied
- Documentation updated
- Code review completed
- CI pipeline passes
- No unresolved issues remain

---

# 13. Documentation Requirements

Every completed feature should update documentation where applicable.

Required documents include:

- User Story
- Sprint Overview
- Sprint Completion Report
- Sprint Screenshots
- Architecture Overview
- Release Notes
- CHANGELOG.md
- README.md (if affected)
- System Design (if architecture changes)

Documentation is considered part of the feature.

---

# 14. Release Process

After sprint completion:

1. Merge Pull Request
2. Update main
3. Create GitHub Release
4. Create Semantic Version Tag
5. Publish Release Notes
6. Update CHANGELOG.md
7. Archive Sprint Documentation
8. Publish Sprint Completion Report
9. Update Product Roadmap if required
10. Mark Sprint Released in GitHub Projects

---

## Current Version Progression

| Version | Release                                |
| ------- | -------------------------------------- |
| v1.0.0  | Marketing Website MVP                  |
| v2.0.0  | Victora OS Foundation                  |
| v3.0.0  | CRM Dashboard & Email Automation       |
| v4.0.0  | Sales Pipeline & Workflow Automation   |
| v5.0.0  | Proposal Management _(Planned)_        |
| v6.0.0  | Client Onboarding _(Planned)_          |
| v7.0.0  | Analytics Platform _(Planned)_         |
| v8.0.0  | AI Platform _(Planned)_                |
| v9.0.0  | Multi-Tenant SaaS Platform _(Planned)_ |

---

# 15. Definition of Done

A User Story is complete when:

- Requirements implemented
- Acceptance Criteria satisfied
- Code committed
- Pull Request created
- Code review completed
- CI passes
- Build succeeds
- Documentation updated
- Tests completed
- Ready for release

---

# 16. Engineering Standards

Victora Technology follows modern engineering practices.

## Development

- Agile Scrum
- SOLID Principles
- Clean Architecture
- Separation of Concerns
- Feature Branch Workflow
- Semantic Versioning
- Conventional Commits

---

## Quality

- Manual Testing
- Unit Testing
- Integration Testing
- API Testing
- Responsive Testing
- Continuous Integration

---

## Security

- Role-Based Access Control
- Secure Authentication
- HTTPS
- Environment Variables
- Input Validation

---

## DevOps

Future platform capabilities include:

- Docker
- Infrastructure as Code
- Kubernetes
- Monitoring
- Logging
- CI/CD Automation
- Cloud Deployment

---

## Documentation

Documentation is maintained alongside development.

Current documentation includes:

- Product Vision
- Product Roadmap
- User Stories
- Sprint Documentation
- System Design
- System Architecture
- API Design
- Database Design
- Security Architecture
- Deployment Architecture
- Release Notes
- Changelog

---

# 17. Long-Term Product Vision

Victora Technology will evolve from a consultancy website into a complete business operations platform.

Future platform modules include:

- CRM
- Sales Pipeline
- Proposal Management
- Client Onboarding
- Business Analytics
- Workflow Automation
- AI Lead Scoring
- AI Business Assistant
- Multi-Tenant SaaS Platform

The engineering workflow defined in this document ensures every release is delivered consistently, documented thoroughly, and built on a scalable foundation that supports Victora's long-term vision.
