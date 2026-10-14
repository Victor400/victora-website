# Victora Technology

**Technology Consultancy • CRM Platform • Sales Automation • Business Intelligence • Future SaaS Platform**

<p align="center">
  <img src="./src/assets/logo.png" alt="Victora Technology Logo" width="180"/>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-v4.0.0-blue" alt="Version 4.0.0"/>
  <img src="https://img.shields.io/badge/status-Active-success" alt="Project status"/>
  <img src="https://img.shields.io/badge/QA-Playwright%20Automation-orange" alt="QA automation"/>
  <img src="https://img.shields.io/badge/React-19-61DAFB" alt="React 19"/>
  <img src="https://img.shields.io/badge/Django-5-092E20" alt="Django 5"/>
  <img src="https://img.shields.io/badge/license-Proprietary-red" alt="Proprietary licence"/>
</p>

<p align="center">
  🌐 <a href="https://victora-tech.co.uk/">Website</a> •
  📖 <a href="./docs/PRODUCT_ROADMAP.md">Product Roadmap</a> •
  🏗 <a href="./docs/SYSTEM_DESIGN.md">System Design</a> •
  📋 <a href="./CHANGELOG.md">Changelog</a>
</p>

---

## Overview

Victora Technology is an end-to-end technology consultancy and business operations platform designed to help organisations improve software quality, modernise legacy systems, automate business processes, and accelerate digital transformation.

The platform combines a professional consultancy website with a CRM, sales pipeline management, workflow automation, lead qualification, reporting, analytics, and a future multi-tenant SaaS architecture.

The project also incorporates a dedicated QA automation framework to improve application reliability, validate critical user journeys, verify API behaviour, and support repeatable regression testing.

## Key Features

- Professional consultancy website
- Lead capture and qualification engine
- CRM dashboard and lead management
- Sales pipeline management
- Opportunity tracking
- Lead scoring engine
- Internal notes and activity timeline
- Email automation and nurture sequences
- Role-based authentication and protected CRM access
- REST API backend
- Technology Review form and lead creation
- Discovery call management
- Automated UI and API integration verification
- Cross-browser test automation
- Automated regression and critical-path checks
- HTML test reporting and failure diagnostics
- Future proposal management, client portal, and AI-powered business automation

---

## Product Vision

Build a modern business operating platform that enables organisations to manage the complete customer lifecycle—from the first enquiry through project delivery, customer success, and long-term business growth.

The engineering vision is to combine maintainable application architecture with automated quality assurance, secure authentication, verifiable integrations, and dependable release processes.

---

## Platform Architecture

![Victora Technology System Architecture](./src/assets/architecture.png)

### Application Components

**Frontend**

The React application provides the public consultancy website, forms, dashboard interfaces, CRM workflows, and user interactions.

**Backend**

The Django backend and Django REST Framework provide API endpoints, application logic, authentication, and data operations.

**Quality Assurance**

The Playwright automation project validates selected frontend journeys, API operations, integration behaviour, and regression scenarios across Chromium, Firefox, and WebKit.

---

## Technology Stack

### Frontend

- React 19
- Vite
- JavaScript (ES6+)
- Tailwind CSS
- React Router

### Backend

- Python 3.12+
- Django 5
- Django REST Framework

### Database

**Development**

- SQLite

**Production**

- PostgreSQL

### QA Automation

- Playwright Test
- TypeScript-based test specifications and configuration
- Browser automation using Chromium, Firefox, and WebKit
- UI and API testing
- Authenticated browser sessions using Playwright storage state
- HTML test reporting
- Screenshots, video recordings, and traces for failed tests
- Feature-based test organisation
- Repeatable test execution through npm scripts

### DevOps and Engineering Tools

- Git and GitHub
- Feature branch workflow
- Conventional Commits
- Semantic Versioning
- GitHub Releases
- ESLint
- Prettier
- Environment-based configuration
- Automated regression testing

---

## Repository Structure

```text
victora-website/
|
|-- docs/
|   |-- Sprint 1 - Marketing Website MVP/
|   |-- Sprint 2 - Victora OS Foundation/
|   |-- Sprint 3 - CRM Dashboard/
|   |-- Sprint 4 - Sales Pipeline & Workflow Automation/
|   |-- PRODUCT_ROADMAP.md
|   |-- SYSTEM_DESIGN.md
|   |-- SYSTEM_ARCHITECTURE.md
|   |-- DOCUMENTATION_STRATEGY.md
|   |-- CHANGELOG.md
|   `-- RELEASE_PLAN.md
|
|-- public/
|
|-- src/
|   `-- assets/
|       |-- logo.png
|       |-- product-overview.png
|       `-- architecture.png
|
|-- victora-backend/
|   `-- Django application and API
|
|-- qa-automation/
|   |-- tests/
|   |   |-- auth/
|   |   |-- 1-authentication/
|   |   |-- 2-ui-api-integration/
|   |   |-- 3-crm-lead-management/
|   |   |-- 4-api-coverage/
|   |   `-- 5-regression/
|   |-- playwright.config.ts
|   |-- package.json
|   |-- .gitignore
|   `-- playwright/
|       `-- .auth/  (local authentication state; not committed)
|
|-- package.json
|-- README.md
`-- CHANGELOG.md
```

_The structure above summarises the principal project areas. Individual files and directories may evolve as development continues._

---

## Development Lifecycle

```text
Product Vision
      |
      v
Product Roadmap
      |
      v
User Stories and Acceptance Criteria
      |
      v
Sprint Planning
      |
      v
Application Development
      |
      v
QA Automation and API Verification
      |
      v
Cross-Browser and Regression Testing
      |
      v
Test Reporting and Failure Investigation
      |
      v
Documentation and Code Review
      |
      v
Versioned Release
      |
      v
Deployment and Continuous Improvement
```

---

# QA Automation — Sprint 5 (US5.1–US5.7)

## Overview

Sprint 5 focuses on building a maintainable automated testing framework for the Victora website and CRM platform.

The work introduces structured Playwright test suites, browser coverage, authentication setup, UI/API integration checks, CRM workflow verification, API testing, regression coverage, and failure diagnostics.

The framework is designed to make test execution repeatable and to provide useful evidence when a test fails.

## User Stories

### US5.1 — Playwright Framework Setup

**Objective:** Establish a maintainable foundation for automated testing.

Implementation includes:

- Playwright test configuration.
- Dedicated test directories organised by feature.
- Chromium, Firefox, and WebKit browser projects.
- A dedicated authentication setup project.
- Reusable browser configuration and execution commands.
- Test discovery and suite organisation.

### US5.2 — Authentication and Protected CRM Testing

**Objective:** Verify authentication and access to protected CRM functionality.

Coverage includes:

- CRM login and authentication setup.
- Authenticated browser sessions.
- Access to protected CRM pages.
- Authentication-related API behaviour.
- Verification of key authenticated user journeys.

### US5.3 — Technology Review Form Testing

**Objective:** Verify form behaviour and submission handling.

Coverage includes:

- Form interaction and submission.
- Required-field validation.
- Invalid email validation.
- Loading behaviour.
- API error handling.
- User-facing responses to submission attempts.

### US5.4 — CRM Lead Management Testing

**Objective:** Validate essential CRM lead-management workflows.

Coverage includes:

- Lead creation.
- Lead details and navigation.
- Lead scoring.
- Lead search.
- Lead status changes.
- Verification that updated status persists after a page reload.

### US5.5 — API Coverage

**Objective:** Verify API behaviour independently of the user interface.

Coverage includes:

- API GET and POST operations.
- Request validation.
- Negative and invalid-input scenarios.
- Authentication and permission behaviour.
- Discovery call API operations.
- Expected HTTP responses and data behaviour.

### US5.6 — UI/API Integration Testing

**Objective:** Verify that frontend actions produce independently verifiable backend results.

Coverage includes:

- Submitting the Technology Review form.
- Verifying lead creation through the API.
- Independently retrieving the resulting record.
- Checking integration behaviour across the UI and backend.
- Testing validation, loading, and error-handling scenarios.

### US5.7 — Test Reporting and Failure Diagnostics

**Objective:** Make test results visible and provide evidence for investigating failures.

Implementation includes:

- Playwright list reporter for console output.
- HTML reporter for detailed test results.
- Screenshots captured on failure.
- Trace retention on failure.
- Video retention on failure.
- Generated test-result and report directories excluded from version control.
- Documented commands for test execution, report viewing, and trace investigation.

### Reporting Configuration

The Playwright configuration uses the following reporting and diagnostic settings:

| Diagnostic        | Configuration       |
| ----------------- | ------------------- |
| Console reporting | `list`              |
| HTML reporting    | `html`              |
| Screenshots       | `only-on-failure`   |
| Traces            | `retain-on-failure` |
| Videos            | `retain-on-failure` |

The exact behaviour of diagnostic artefacts depends on the configured Playwright options and the test run.

---

## Test Suite Organisation

The test suite is organised into feature-based directories.

| Directory                      | Purpose                                                      |
| ------------------------------ | ------------------------------------------------------------ |
| `tests/auth/`                  | Authentication setup, where applicable                       |
| `tests/1-authentication/`      | Login and protected CRM workflows                            |
| `tests/2-ui-api-integration/`  | Frontend and backend integration                             |
| `tests/3-crm-lead-management/` | Lead creation, details, scoring, search, and status          |
| `tests/4-api-coverage/`        | API authentication, GET/POST, validation, and negative cases |
| `tests/5-regression/`          | Smoke tests, critical paths, and regression scenarios        |

This organisation makes it easier to run a specific group of tests, identify failures by feature, and extend coverage as new functionality is introduced.

---

## Running the Automated Tests

### Prerequisites

Before running the suite:

- Install a supported version of Node.js and npm.
- Install the project dependencies.
- Start the required frontend and backend services.
- Configure valid test credentials and environment variables locally.
- Ensure the authentication setup can complete successfully.

From PowerShell, navigate to the automation project:

```powershell
cd C:\Users\olu-a\victora-website\qa-automation
npm install
```

Install the browser binaries if they are not already available:

```powershell
npx playwright install
```

### Test Execution Commands

| Command                    | Purpose                             |
| -------------------------- | ----------------------------------- |
| `npm test`                 | Run the configured Playwright suite |
| `npm run test:all`         | Run the suite using one worker      |
| `npm run test:chromium`    | Run Chromium tests                  |
| `npm run test:firefox`     | Run Firefox tests                   |
| `npm run test:webkit`      | Run WebKit tests                    |
| `npm run test:setup`       | Run authentication setup            |
| `npm run test:auth`        | Run authentication tests            |
| `npm run test:integration` | Run UI/API integration tests        |
| `npm run test:leads`       | Run CRM lead-management tests       |
| `npm run test:api`         | Run API coverage tests              |
| `npm run test:regression`  | Run regression tests                |
| `npm run test:critical`    | Run critical-path regression tests  |
| `npm run test:list`        | List discovered tests               |

**Note:** Commands should match the scripts currently defined in `qa-automation/package.json`. Some suites may depend on the setup project and running application services.

### Running an Individual Test

Run a focused WebKit test using:

```powershell
npx playwright test tests/1-authentication/protected-crm/crm.spec.ts --project=webkit --grep "updated lead status persists after reload" --workers=1
```

This is useful when investigating a browser-specific failure without rerunning the entire suite.

---

## HTML Reports and Failure Investigation

### Viewing the HTML Report

After running the tests, open the generated report:

```powershell
npm run report:open
```

Alternatively:

```powershell
npm run report
```

The report provides an overview of execution results, passed and failed tests, and available diagnostic attachments.

### Diagnostic Artefacts

Generated results and failure evidence are stored in the automation project. A typical layout is:

```text
qa-automation/
|-- playwright-report/
`-- test-results/
    |-- test-failed-1.png
    |-- video.webm
    |-- error-context.md
    `-- trace.zip
```

The precise filenames and contents depend on the test run.

To inspect a trace, use the path printed in the test output:

```powershell
npx playwright show-trace "test-results/path-to-trace.zip"
```

### Failure Investigation Process

1. Identify the failed test and assertion.
2. Review the HTML report and error output.
3. Inspect the screenshot and video, when available.
4. Open the trace to review the sequence of browser actions.
5. Determine whether the cause is test logic, timing, navigation, browser compatibility, or application behaviour.
6. Correct the underlying issue and rerun the focused test.
7. Rerun the relevant regression suite to check for unintended side effects.

Assertions should not be weakened simply to make a failing test pass.

### Version-Control Hygiene

The automation project's `.gitignore` excludes generated test results, reports, browser caches, and local authentication state.

Environment files containing credentials and generated authentication state must not be committed.

---

## QA Execution Status

The latest reported verification confirmed that the Playwright suites passed when executed independently against Chromium, Firefox, and WebKit.

The CRM lead-management tests include a persistence check that verifies an updated lead status remains visible after reloading the page.

The framework also provides reporting and diagnostic capabilities to support investigation of future failures.

**Verification note:** Exact pass counts are intentionally omitted here. Record the totals from the latest completed run when publishing a formal test report. Test results describe a specific execution and should be refreshed whenever relevant application or test code changes.

---

## Engineering Standards

Victora follows modern software engineering and quality assurance practices:

- Agile Scrum and user-story-driven development.
- SOLID principles and separation of concerns.
- Feature-based test organisation.
- Reusable automation configuration.
- Meaningful test names and assertions.
- Independent API verification for integration scenarios.
- Cross-browser testing.
- Regression testing of critical user journeys.
- Failure investigation using trace and screenshot evidence.
- Conventional Commits and feature branch workflow.
- Semantic Versioning.
- Continuous documentation.
- Secure handling of credentials and authentication state.
- Continuous improvement through test results and code review.

---

# Current Sprint

## Sprint 5 — QA Automation and Quality Engineering

Current work focuses on:

- Playwright framework and browser configuration.
- Authentication and protected CRM testing.
- Technology Review form validation.
- CRM lead-management workflows.
- API coverage and negative scenarios.
- UI/API integration verification.
- HTML reporting and failure diagnostics.
- Cross-browser verification.
- Documentation and regression testing.

The Sprint 5 work complements the existing CRM and sales workflow development by improving the repeatability and visibility of software quality checks.

---

# Product Roadmap

| Phase                                     | Status      |
| ----------------------------------------- | ----------- |
| 🟢 Marketing Website MVP                  | Complete    |
| 🟢 Victora OS Foundation                  | Complete    |
| 🟢 CRM Dashboard and Email Automation     | Complete    |
| 🟡 Sales Pipeline and Workflow Automation | In Progress |
| 🟡 QA Automation and Quality Engineering  | In Progress |
| ⚪ Proposal Management                    | Planned     |
| ⚪ Client Portal                          | Planned     |
| ⚪ Business Analytics                     | Planned     |
| ⚪ AI Business Platform                   | Planned     |
| ⚪ Multi-Tenant SaaS Platform             | Planned     |

---

# Project Statistics

| Metric                                  |       Value |
| --------------------------------------- | ----------: |
| Completed sprints before current sprint |           4 |
| Current sprint                          |    Sprint 5 |
| Existing product releases               |           4 |
| Documentation files                     |         50+ |
| User stories                            |         35+ |
| Architecture documents                  |    Multiple |
| Release approach                        |   Versioned |
| Development methodology                 | Agile Scrum |

These figures reflect existing project information and should be updated as the project evolves.

---

# Documentation

The repository contains project documentation covering:

- Product vision and roadmap.
- Sprint documentation.
- User stories and acceptance criteria.
- System design and architecture.
- QA automation and test execution.
- API and integration behaviour.
- Release planning and release notes.
- Changelog and technical specifications.
- Business and product documentation.

Professional Microsoft Word and PDF versions are maintained separately for business stakeholders.

---

# Releases

| Version | Description                            |
| ------- | -------------------------------------- |
| v1.0.0  | Marketing Website MVP                  |
| v2.0.0  | Victora OS Foundation                  |
| v3.0.0  | CRM Dashboard and Email Automation     |
| v4.0.0  | Sales Pipeline and Workflow Automation |

Sprint 5 introduces QA automation improvements alongside existing product development. A new release version should be recorded when a release is formally prepared and published.

---

# Future Vision

Victora Technology is evolving into a complete business operating platform supporting:

- CRM and customer lifecycle management.
- Sales and opportunity management.
- Proposal generation.
- Client portal.
- Project management.
- Customer success.
- Business intelligence.
- AI business assistant.
- Analytics dashboards.
- Subscription billing.
- Multi-tenant SaaS architecture.
- Reliable automated quality assurance across critical application workflows.

---

# About the Founder

Victora Technology was founded by **Victor Adesina**, a Software Engineer and Technology Consultant with a passion for building scalable software platforms that help organisations improve quality, automate operations, and accelerate business growth.

**Website:** [https://victora-tech.co.uk/](https://victora-tech.co.uk/)

**Email:** [info@victora-tech.co.uk](mailto:info@victora-tech.co.uk)

**Company:** Victora Software Technology Ltd

---

# License

Copyright © 2026 Victora Software Technology Ltd.

All Rights Reserved.

This repository contains proprietary software and documentation.

Unauthorised copying, modification, distribution, or commercial use is prohibited without prior written permission from Victora Software Technology Ltd.
