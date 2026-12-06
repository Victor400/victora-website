# Victora QA Automation â€” Test Coverage

**Project:** Victora Software Technology Ltd
**Repository:** `victora-website`
**Framework:** Playwright with TypeScript and Cucumber.js (BDD)
**Frontend:** React
**Backend:** Django REST Framework

---

## 1. Introduction

This document describes the automated test coverage implemented for the Victora website and CRM platform.

The framework combines Playwright-based automated testing with Cucumber Behaviour-Driven Development (BDD). Together, these approaches provide coverage across several testing levels:

- Browser-based user-interface testing.
- API endpoint testing.
- UI-to-API integration testing.
- Authentication and access-control testing.
- Input validation and negative testing.
- Regression and critical-path testing.
- Cross-browser execution.
- Behaviour-driven acceptance testing.
- Native and containerised test execution.

The objective is to verify that important application workflows function correctly, backend endpoints behave as expected, and frontend and backend components work together reliably.

Coverage is organised by feature and testing responsibility.

This document describes functional test coverage and the discovered automated test inventory. It does not represent a measured percentage of source-code coverage. Code coverage measurement would require separate instrumentation and reporting.

## 2. Test Inventory Overview

The current Playwright test discovery reports:

| Measure                                            |  Result |
| -------------------------------------------------- | ------: |
| Playwright test files                              |      26 |
| Logical application scenarios                      |      80 |
| Configured browser projects                        |       3 |
| Application test instances across browser projects |     240 |
| Authentication setup tests                         |       1 |
| **Total discovered Playwright tests**              | **241** |

The 80 application scenarios are discovered under each of the three configured browser projects, producing 240 project-specific test instances.

This includes API tests, which are executed under each project configuration even though they do not necessarily involve browser interactions.

The additional setup test authenticates the CRM user and prepares the browser storage state required by the dependent browser projects.

### 2.1 Browser Project Coverage

| Browser project | Browser configuration    | Discovered scenarios |
| --------------- | ------------------------ | -------------------: |
| Chromium        | Desktop Chrome           |                   80 |
| Firefox         | Desktop Firefox          |                   80 |
| WebKit          | Desktop Safari           |                   80 |
| Setup           | CRM authentication setup |                    1 |

The browser projects use the shared Playwright configuration and authentication setup.

**Important:** The 80 discovered scenarios per project include both browser-based tests and API tests. The API scenarios are repeated under each project configuration; they should not be interpreted as 80 unique browser-interaction scenarios.

These figures represent discovered tests from:

```powershell
npx playwright test --list
```

Test discovery does not execute the tests or establish that they have passed.

### 2.2 Cucumber BDD Coverage

The framework also includes a separate Cucumber.js BDD test layer.

| Measure                        |                 Result |
| ------------------------------ | ---------------------: |
| BDD feature files              |                      1 |
| BDD scenarios                  |                     19 |
| BDD steps                      |                    148 |
| Step-definition implementation |             TypeScript |
| Browser automation             |               Chromium |
| Execution formatter            |      Terminal progress |
| Failure diagnostics            | Screenshot attachments |

The current BDD feature is:

`features/technology-review/technology-review.feature`

It describes Technology Review behaviour using Gherkin scenarios.

The BDD suite is separate from the Playwright test inventory above. Its 19 scenarios must not be added to the 80 Playwright logical scenarios or the 241 discovered Playwright test instances.

The BDD execution results have been validated locally, in Docker, and through GitHub Actions.

## 3. Coverage by Test Area

| Test area                                  | Logical scenarios | Main responsibility                                     |
| ------------------------------------------ | ----------------: | ------------------------------------------------------- |
| Authentication and protected CRM           |                23 | Login, dashboard, navigation and CRM workflows          |
| Technology Review integration              |                 6 | Form behaviour and backend integration                  |
| CRM lead management                        |                11 | Lead creation, details, scoring, search and status      |
| API coverage                               |                33 | Endpoint behaviour, security and validation             |
| Regression and smoke testing               |                 7 | Critical workflows and website functionality            |
| **Total Playwright application scenarios** |            **80** |                                                         |
| Cucumber BDD                               |                19 | Behaviour-driven Technology Review acceptance scenarios |

The following sections describe the individual coverage areas.

## 4. Authentication and Protected CRM

**Test file:**

`tests/1-authentication/protected-crm/crm.spec.ts`

**Coverage: 23 scenarios per browser project.**

This suite verifies access to protected CRM functionality and important dashboard workflows.

### 4.1 CRM Authentication

The tests verify:

- Unauthenticated users are redirected to the login page.
- Valid CRM credentials allow access to the dashboard.
- Invalid credentials are rejected.
- An authenticated CRM session survives a page reload.

### 4.2 CRM Dashboard

The tests verify:

- The dashboard loads successfully.
- Dashboard quick actions are visible.
- Dashboard refresh functionality works.

### 4.3 Discovery Calls

The tests verify:

- The discovery calls page loads successfully.
- Discovery call data is displayed.
- A discovery call's status can be updated.

### 4.4 Sales Pipeline

The tests verify:

- The sales pipeline page loads successfully.
- Pipeline stages are displayed.
- An opportunity can be moved to another stage.

### 4.5 Opportunities

The tests verify:

- Opportunities are displayed.
- A user can navigate from an opportunity to its associated lead.

### 4.6 Critical CRM Navigation

The tests verify navigation:

- From the dashboard to Discovery Calls.
- From the dashboard to Pipeline.
- From the sidebar to Dashboard.
- From the sidebar to Discovery Calls.
- From the sidebar to Opportunities.
- From the sidebar to Pipeline.

### 4.7 Lead Workflow

The tests verify:

- A user can open a lead.
- A user can update a lead's status and view its status history.

## 5. Technology Review UI and API Integration

**Test file:**

`tests/2-ui-api-integration/technology-review/technology-review.e2e.spec.ts`

**Coverage: 6 scenarios per browser project.**

This suite verifies the Technology Review form and its interaction with the backend.

The scenarios cover:

1. Successful completion and submission of the form.
2. Required-field validation preventing incomplete submission.
3. Browser validation rejecting an invalid email address.
4. Loading-state feedback while the submission request is processing.
5. Display of an API error message when submission fails.
6. Independent API verification that a successful UI submission creates a lead.

This suite provides coverage beyond basic form interaction by checking the relationship between the submitted frontend data and the resulting backend record.

## 6. CRM Lead Management

The lead-management tests are organised into separate feature areas.

### 6.1 Lead Creation

**Test file:**

`tests/3-crm-lead-management/lead-creation/lead-creation.spec.ts`

**Coverage: 1 scenario per browser project.**

Verifies that submitting the Technology Review form creates a lead that becomes visible in the CRM.

### 6.2 Lead Details

**Test file:**

`tests/3-crm-lead-management/lead-details/lead-details.spec.ts`

**Coverage: 1 scenario per browser project.**

Verifies that a user can open a lead and view its details.

### 6.3 Lead Scoring

**Test file:**

`tests/3-crm-lead-management/lead-score/lead-score.spec.ts`

**Coverage: 1 scenario per browser project.**

Verifies that a lead score is visible in both the pipeline and lead details.

### 6.4 Lead Search and Filtering

**Test file:**

`tests/3-crm-lead-management/lead-search/lead-search-filtering.spec.ts`

**Coverage: 6 scenarios per browser project.**

The tests verify:

- Searching independently by lead name, email and company.
- Filtering by lead status.
- Filtering by lead category.
- Filtering by lead temperature.
- Combining search with all three filters.
- Clearing filters and restoring the lead list.

This provides coverage for individual filters and combined filtering behaviour.

### 6.5 Lead Search

**Test file:**

`tests/3-crm-lead-management/lead-search/lead-search.spec.ts`

**Coverage: 1 scenario per browser project.**

Verifies that a user can search for a lead by email and restore the lead list.

### 6.6 Lead Status

**Test file:**

`tests/3-crm-lead-management/lead-status/lead-status.spec.ts`

**Coverage: 1 scenario per browser project.**

Verifies that a user can update a lead's status and confirm that the change persists.

## 7. API Coverage

API tests are located under:

`tests/4-api-coverage/`

**Coverage: 33 scenarios per browser project.**

The API suite tests backend behaviour directly using Playwright API request contexts and the reusable API client.

### 7.1 API Authentication

**Test file:**

`authentication/api-authentication.spec.ts`

**Coverage: 2 scenarios.**

Verifies:

- An unauthenticated request to the authentication endpoint is rejected.
- An authenticated request returns the current user.

### 7.2 Discovery Call GET Endpoints

**Test file:**

`get/discovery-calls.get.api.spec.ts`

**Coverage: 2 scenarios.**

Verifies:

- Discovery calls can be retrieved with the expected response structure.
- Discovery call availability returns the expected response structure.

### 7.3 Lead Detail GET Endpoint

**Test file:**

`get/lead-detail.get.api.spec.ts`

**Coverage: 2 scenarios.**

Verifies:

- A lead detail request returns HTTP 200 and the expected response structure.
- A request for a non-existent lead returns HTTP 404.

### 7.4 CRM Lead List GET Endpoint

**Test file:**

`get/lead-list.get.api.spec.ts`

**Coverage: 7 scenarios.**

Verifies:

- Unauthenticated users cannot retrieve the CRM lead list.
- The lead list returns the expected response structure.
- Search works by name, email and company.
- Search is case-insensitive.
- Filtering by status works.
- Filtering by category and temperature works.
- Search and all three filters can be combined.

### 7.5 Opportunity Forecast GET Endpoint

**Test file:**

`get/opportunity-forecast.get.api.spec.ts`

**Coverage: 1 scenario.**

Verifies that the opportunity forecast endpoint returns HTTP 200 and the expected response structure.

### 7.6 Discovery Call Negative Testing

**Test file:**

`negative/discovery-calls.negative.api.spec.ts`

**Coverage: 2 scenarios.**

Verifies:

- Booking without a lead or email returns a validation error.
- Anonymous users cannot retrieve the discovery call list.

### 7.7 Lead Negative Testing

**Test file:**

`negative/leads.negative.api.spec.ts`

**Coverage: 1 scenario.**

Verifies that submitting a lead without a name returns a validation error.

### 7.8 Discovery Call POST Endpoint

**Test file:**

`post/discovery-calls.post.api.spec.ts`

**Coverage: 2 scenarios.**

Verifies:

- A valid public discovery call submission returns HTTP 201 and the expected response structure.
- An anonymous user cannot book against an existing CRM lead.

### 7.9 Lead POST Endpoint

**Test file:**

`post/leads.post.api.spec.ts`

**Coverage: 1 scenario.**

Verifies that a valid lead submission returns HTTP 201 and the expected response structure.

### 7.10 Discovery Call Management Validation

**Test file:**

`validation/discovery-calls.management.validation.api.spec.ts`

**Coverage: 4 scenarios.**

Verifies:

- Invalid call outcomes are rejected.
- Invalid next-stage values are rejected.
- Malformed follow-up dates are rejected.
- Partial updates preserve other management fields.

### 7.11 Discovery Call Status Validation

**Test file:**

`validation/discovery-calls.status.validation.api.spec.ts`

**Coverage: 2 scenarios.**

Verifies:

- Anonymous status updates are rejected.
- Authenticated status updates are permitted.

### 7.12 Discovery Call Input Validation

**Test file:**

`validation/discovery-calls.validation.api.spec.ts`

**Coverage: 4 scenarios.**

Verifies:

- Missing email and lead information returns a validation error.
- Invalid email addresses are rejected.
- Invalid meeting types are rejected.
- Invalid meeting durations are rejected.

### 7.13 Lead Input Validation

**Test file:**

`validation/leads.validation.api.spec.ts`

**Coverage: 3 scenarios.**

Verifies:

- Missing required fields return validation errors.
- Invalid email addresses are rejected.
- Invalid service choices are rejected.

## 8. Regression and Smoke Testing

Regression tests are located under:

`tests/5-regression/`

**Coverage: 7 scenarios per browser project.**

### 8.1 Critical CRM Path

**Test file:**

`critical-path/crm-critical-path.spec.ts`

**Coverage: 1 scenario.**

Verifies that an authenticated user can access the CRM dashboard and Discovery Calls.

### 8.2 Full CRM Regression

**Test file:**

`full-regression/crm-full-regression.spec.ts`

**Coverage: 1 scenario.**

Verifies a complete lead workflow:

1. Create a new lead.
2. Review the lead.
3. Qualify the lead.
4. Reload the application.
5. Verify the lead remains available.

### 8.3 Discovery Call Management Regression

**Test file:**

`full-regression/discovery-call-management.spec.ts`

**Coverage: 1 scenario.**

Verifies that discovery call management fields persist after an update and a fresh API read.

### 8.4 Homepage Smoke Tests

**Test file:**

`smoke/homepage.smoke.spec.ts`

**Coverage: 4 scenarios.**

Verifies:

- The homepage loads successfully.
- Core homepage sections are visible.
- Primary navigation links navigate to the correct sections.
- Legal pages are accessible.

## 9. Cucumber Behaviour-Driven Development (BDD)

The framework includes a Cucumber.js implementation to support behaviour-driven acceptance testing.

BDD scenarios are written in Gherkin, allowing application behaviour to be described in a format that is understandable to technical and non-technical stakeholders.

The current implementation focuses on the Technology Review workflow.

### 9.1 BDD Feature

**Feature file:**

`features/technology-review/technology-review.feature`

**Coverage: 19 scenarios and 148 steps.**

The feature file describes expected Technology Review behaviour through Gherkin scenarios.

It provides a business-readable representation of the workflow and its expected outcomes.

### 9.2 BDD Implementation

The implementation is organised into the following files:

| File                                                   | Responsibility                                            |
| ------------------------------------------------------ | --------------------------------------------------------- |
| `cucumber.cjs`                                         | Cucumber configuration and execution settings             |
| `features/technology-review/technology-review.feature` | Gherkin feature and scenarios                             |
| `step-definitions/technology-review.steps.ts`          | TypeScript step definitions                               |
| `support/hooks.ts`                                     | Scenario lifecycle, browser setup and failure diagnostics |
| `support/world.ts`                                     | Shared scenario context                                   |
| `helpers/data/technologyReviewBddData.ts`              | Reusable BDD test data                                    |

The BDD implementation also reuses existing framework components:

- `pages/TechnologyReviewPage.ts`
- `api/apiClient.ts`

This avoids unnecessarily duplicating page interaction and API functionality.

### 9.3 BDD Test Responsibilities

The BDD layer provides a behaviour-focused way of validating the Technology Review workflow.

Its responsibilities include:

- Describing expected application behaviour in Gherkin.
- Mapping business-readable steps to TypeScript implementations.
- Reusing existing page-object functionality.
- Reusing the shared API client where backend verification is required.
- Maintaining shared scenario context through the Cucumber World implementation.
- Managing browser lifecycle through Cucumber hooks.
- Capturing screenshots when a scenario fails.

### 9.4 BDD Execution Results

The following results have been verified:

| Execution                 | Result                                                        |
| ------------------------- | ------------------------------------------------------------- |
| Local Cucumber execution  | 19 scenarios passed, 148 steps passed                         |
| Cucumber dry-run          | 19 scenarios discovered, 148 steps recognised                 |
| TypeScript validation     | Passed                                                        |
| Docker Cucumber execution | 19 scenarios passed, 148 steps passed                         |
| GitHub Actions            | Native and containerised test pipelines executed successfully |

The dry-run command verifies scenario discovery and step-definition matching without executing the browser tests.

### 9.5 BDD and Playwright Responsibilities

Cucumber does not replace Playwright. It uses Playwright browser automation through the existing framework.

The two approaches serve complementary purposes:

| Playwright                                 | Cucumber BDD                                 |
| ------------------------------------------ | -------------------------------------------- |
| Test implementation and browser automation | Behaviour-focused acceptance scenarios       |
| TypeScript test specifications             | Gherkin feature descriptions                 |
| Page objects and fixtures                  | Step definitions and shared scenario context |
| Direct UI, API and regression testing      | Business-readable workflow validation        |
| Chromium, Firefox and WebKit projects      | Current BDD execution uses Chromium          |

The existing Playwright suite remains responsible for the broader cross-browser, API, authentication, CRM and regression inventory.

The current BDD implementation provides an additional acceptance-testing layer rather than another browser-project expansion of the existing Playwright inventory.

### 9.6 Current BDD Reporting

Cucumber currently uses the terminal progress formatter.

Failure hooks capture and attach screenshots when a scenario fails.

The existing Playwright HTML report remains separate from Cucumber execution output. A dedicated Cucumber HTML or JSON reporting configuration can be introduced as a future improvement.

## 10. Authentication Setup

**Setup file:**

`tests/auth/auth.setup.ts`

The setup project contains one authentication setup test:

`authenticate CRM user`

It prepares the authenticated browser storage state used by the dependent browser projects.

The setup project is configured as a dependency of Chromium, Firefox and WebKit.

This allows the framework to reuse authenticated browser state rather than requiring every protected CRM test to repeat the initial login process.

The Cucumber implementation has its own scenario lifecycle hooks and does not use the Playwright setup project as its browser lifecycle mechanism.

## 11. Cross-Browser Testing Strategy

The Playwright framework executes the application test scenarios against:

- Chromium.
- Firefox.
- WebKit.

This helps identify browser-specific differences in:

- Form behaviour.
- Browser validation.
- Navigation.
- Session handling.
- UI rendering.
- User interactions.
- Frontend and backend integration.

The shared Playwright configuration defines the browser projects and their authentication dependency.

The current test inventory shows 80 application scenarios discovered under each browser project.

This includes API tests repeated under each project configuration, so the total should not be interpreted as 240 unique browser-interface scenarios.

The current Cucumber BDD suite runs separately using Chromium. It does not currently provide equivalent Firefox and WebKit execution.

## 12. Test Execution and Validation Commands

Run commands from the `qa-automation` directory.

### 12.1 List Discovered Playwright Tests

```powershell
npx playwright test --list
```

Lists discovered tests without executing them.

### 12.2 Run the Complete Playwright Suite

```powershell
npx playwright test --workers=1
```

Executes the Playwright test suite using one worker.

### 12.3 Run Chromium Only

```powershell
npx playwright test --project=chromium --workers=1
```

### 12.4 Run Firefox Only

```powershell
npx playwright test --project=firefox --workers=1
```

### 12.5 Run WebKit Only

```powershell
npx playwright test --project=webkit --workers=1
```

### 12.6 Run API Coverage

```powershell
npx playwright test tests/4-api-coverage --workers=1
```

### 12.7 Run CRM Lead Management

```powershell
npx playwright test tests/3-crm-lead-management --workers=1
```

### 12.8 Run Regression Tests

```powershell
npx playwright test tests/5-regression --workers=1
```

### 12.9 Run Cucumber BDD Tests

```powershell
npm run test:bdd
```

Executes the Cucumber Technology Review feature scenarios.

### 12.10 Validate Cucumber Scenario Discovery

```powershell
npm run test:bdd -- --dry-run
```

Checks that Cucumber can discover the feature scenarios and match their steps to the implemented step definitions without executing the browser tests.

### 12.11 Run TypeScript Validation

```powershell
npx tsc --noEmit
```

Checks TypeScript types without generating compiled output.

### 12.12 Open the Playwright HTML Report

```powershell
npm run report
```

Opens the generated Playwright HTML report.

## 13. Coverage Boundaries and Future Opportunities

The current inventory provides meaningful coverage of authentication, CRM workflows, lead management, discovery calls, API validation, Technology Review acceptance behaviour and core website functionality.

Test discovery and successful execution do not demonstrate complete application coverage.

The following areas should be considered for future expansion where they are relevant to product requirements and risk:

- Additional opportunity lifecycle scenarios.
- More detailed dashboard data and calculation checks.
- Pagination and sorting edge cases.
- Additional API permission and boundary-condition tests.
- Broader Cucumber feature coverage across CRM workflows.
- Cucumber scenarios for discovery call management and lead lifecycle behaviour.
- Dedicated Cucumber HTML or JSON reporting.
- Accessibility testing.
- Responsive layout testing across viewport sizes.
- Performance and load testing.
- Broader end-to-end workflows involving multiple CRM features.
- Additional cross-browser acceptance testing for BDD scenarios.

These are potential improvements, not claims that the current framework already covers them.

## 14. Coverage Summary

The current discovered Playwright inventory consists of:

| Coverage area                              | Scenarios |
| ------------------------------------------ | --------: |
| Authentication and protected CRM           |        23 |
| Technology Review integration              |         6 |
| CRM lead management                        |        11 |
| API coverage                               |        33 |
| Regression and smoke testing               |         7 |
| **Total Playwright application scenarios** |    **80** |
| Shared authentication setup                |         1 |
| **Total discovered Playwright tests**      |   **241** |

The 80 Playwright application scenarios are repeated across Chromium, Firefox and WebKit, resulting in 240 project-specific test instances, in addition to the shared authentication setup test.

The additional Cucumber BDD inventory consists of:

| BDD coverage measure |                           Result |
| -------------------- | -------------------------------: |
| Feature files        |                                1 |
| Scenarios            |                               19 |
| Steps                |                              148 |
| Browser execution    |                         Chromium |
| Verified execution   | Local, Docker and GitHub Actions |

The BDD scenarios are an additional test layer and are not included in the Playwright discovery total.

These figures describe the current discovered test inventory and verified BDD implementation. They should not be interpreted as a test pass rate, an execution result for every individual Playwright scenario, or a percentage of application source-code coverage.

Together, Playwright and Cucumber provide a structured foundation for validating the Victora platform at browser, API, integration and behaviour-driven acceptance levels.

The framework can continue to expand as new functionality is introduced, while reusing established page objects, API clients, test data and execution infrastructure.

---

**Document:** Test Coverage
**Project:** Victora Software Technology Ltd
**Repository:** `victora-website`
**Framework:** Playwright with TypeScript and Cucumber.js (BDD)
