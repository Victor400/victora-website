# Victora QA Automation — Test Coverage

**Project:** Victora Software Technology Ltd  
**Repository:** `victora-website`  
**Framework:** Playwright with TypeScript  
**Frontend:** React  
**Backend:** Django REST Framework

---

## 1. Introduction

This document describes the automated test coverage implemented for the Victora website and CRM platform.

The framework covers application functionality at several levels:

- Browser-based user-interface testing.
- API endpoint testing.
- UI-to-API integration testing.
- Authentication and access-control testing.
- Input validation and negative testing.
- Regression and critical-path testing.
- Cross-browser execution.

The objective is to verify that important application workflows function correctly, backend endpoints behave as expected, and frontend and backend components work together reliably.

Coverage is organised by feature and testing responsibility.

## 2. Test inventory overview

The current Playwright test discovery reports:

| Measure                    |  Result |
| -------------------------- | ------: |
| Test files                 |      26 |
| Logical test scenarios     |      80 |
| Browser projects           |       3 |
| Browser test executions    |     240 |
| Authentication setup tests |       1 |
| Total discovered tests     | **241** |

The 80 application test scenarios are discovered under each of the three browser projects.

The additional setup test authenticates the CRM user and prepares the browser storage state required by the dependent browser projects.

### 2.1 Browser coverage

| Browser project | Browser configuration    | Discovered scenarios |
| --------------- | ------------------------ | -------------------: |
| Chromium        | Desktop Chrome           |                   80 |
| Firefox         | Desktop Firefox          |                   80 |
| WebKit          | Desktop Safari           |                   80 |
| Setup           | CRM authentication setup |                    1 |

The browser projects use the shared Playwright configuration and authentication setup.

**Important:** These figures represent discovered tests from `npx playwright test --list`. Test discovery does not execute the tests or establish that they have passed.

## 3. Coverage by test area

| Test area                        | Logical scenarios | Main responsibility                                |
| -------------------------------- | ----------------: | -------------------------------------------------- |
| Authentication and protected CRM |                23 | Login, dashboard, navigation and CRM workflows     |
| Technology Review integration    |                 6 | Form behaviour and backend integration             |
| CRM lead management              |                11 | Lead creation, details, scoring, search and status |
| API coverage                     |                33 | Endpoint behaviour, security and validation        |
| Regression and smoke testing     |                 7 | Critical workflows and website functionality       |
| **Total**                        |            **80** |                                                    |

The following sections describe the individual coverage areas.

## 4. Authentication and protected CRM

**Test file:**

`tests/1-authentication/protected-crm/crm.spec.ts`

**Coverage: 23 scenarios per browser project.**

This suite verifies access to protected CRM functionality and important dashboard workflows.

### 4.1 CRM authentication

The tests verify:

- Unauthenticated users are redirected to the login page.
- Valid CRM credentials allow access to the dashboard.
- Invalid credentials are rejected.
- An authenticated CRM session survives a page reload.

### 4.2 CRM dashboard

The tests verify:

- The dashboard loads successfully.
- Dashboard quick actions are visible.
- Dashboard refresh functionality works.

### 4.3 Discovery calls

The tests verify:

- The discovery calls page loads successfully.
- Discovery call data is displayed.
- A discovery call's status can be updated.

### 4.4 Sales pipeline

The tests verify:

- The sales pipeline page loads successfully.
- Pipeline stages are displayed.
- An opportunity can be moved to another stage.

### 4.5 Opportunities

The tests verify:

- Opportunities are displayed.
- A user can navigate from an opportunity to its associated lead.

### 4.6 Critical CRM navigation

The tests verify navigation:

- From the dashboard to Discovery Calls.
- From the dashboard to Pipeline.
- From the sidebar to Dashboard.
- From the sidebar to Discovery Calls.
- From the sidebar to Opportunities.
- From the sidebar to Pipeline.

### 4.7 Lead workflow

The tests verify:

- A user can open a lead.
- A user can update a lead's status and view its status history.

## 5. Technology Review UI and API integration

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

## 6. CRM lead management

The lead-management tests are organised into separate feature areas.

### 6.1 Lead creation

**Test file:**

`tests/3-crm-lead-management/lead-creation/lead-creation.spec.ts`

**Coverage: 1 scenario per browser project.**

Verifies that submitting the Technology Review form creates a lead that becomes visible in the CRM.

### 6.2 Lead details

**Test file:**

`tests/3-crm-lead-management/lead-details/lead-details.spec.ts`

**Coverage: 1 scenario per browser project.**

Verifies that a user can open a lead and view its details.

### 6.3 Lead scoring

**Test file:**

`tests/3-crm-lead-management/lead-score/lead-score.spec.ts`

**Coverage: 1 scenario per browser project.**

Verifies that a lead score is visible in both the pipeline and lead details.

### 6.4 Lead search and filtering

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

### 6.5 Lead search

**Test file:**

`tests/3-crm-lead-management/lead-search/lead-search.spec.ts`

**Coverage: 1 scenario per browser project.**

Verifies that a user can search for a lead by email and restore the lead list.

### 6.6 Lead status

**Test file:**

`tests/3-crm-lead-management/lead-status/lead-status.spec.ts`

**Coverage: 1 scenario per browser project.**

Verifies that a user can update a lead's status and confirm that the change persists.

## 7. API coverage

API tests are located under:

`tests/4-api-coverage/`

**Coverage: 33 scenarios per browser project.**

The API suite tests backend behaviour directly using Playwright API request contexts and the reusable API client.

### 7.1 API authentication

**Test file:**

`authentication/api-authentication.spec.ts`

**Coverage: 2 scenarios.**

Verifies:

- An unauthenticated request to the authentication endpoint is rejected.
- An authenticated request returns the current user.

### 7.2 Discovery call GET endpoints

**Test file:**

`get/discovery-calls.get.api.spec.ts`

**Coverage: 2 scenarios.**

Verifies:

- Discovery calls can be retrieved with the expected response structure.
- Discovery call availability returns the expected response structure.

### 7.3 Lead detail GET endpoint

**Test file:**

`get/lead-detail.get.api.spec.ts`

**Coverage: 2 scenarios.**

Verifies:

- A lead detail request returns HTTP 200 and the expected response structure.
- A request for a non-existent lead returns HTTP 404.

### 7.4 CRM lead list GET endpoint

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

### 7.5 Opportunity forecast GET endpoint

**Test file:**

`get/opportunity-forecast.get.api.spec.ts`

**Coverage: 1 scenario.**

Verifies that the opportunity forecast endpoint returns HTTP 200 and the expected response structure.

### 7.6 Discovery call negative testing

**Test file:**

`negative/discovery-calls.negative.api.spec.ts`

**Coverage: 2 scenarios.**

Verifies:

- Booking without a lead or email returns a validation error.
- Anonymous users cannot retrieve the discovery call list.

### 7.7 Lead negative testing

**Test file:**

`negative/leads.negative.api.spec.ts`

**Coverage: 1 scenario.**

Verifies that submitting a lead without a name returns a validation error.

### 7.8 Discovery call POST endpoint

**Test file:**

`post/discovery-calls.post.api.spec.ts`

**Coverage: 2 scenarios.**

Verifies:

- A valid public discovery call submission returns HTTP 201 and the expected response structure.
- An anonymous user cannot book against an existing CRM lead.

### 7.9 Lead POST endpoint

**Test file:**

`post/leads.post.api.spec.ts`

**Coverage: 1 scenario.**

Verifies that a valid lead submission returns HTTP 201 and the expected response structure.

### 7.10 Discovery call management validation

**Test file:**

`validation/discovery-calls.management.validation.api.spec.ts`

**Coverage: 4 scenarios.**

Verifies:

- Invalid call outcomes are rejected.
- Invalid next-stage values are rejected.
- Malformed follow-up dates are rejected.
- Partial updates preserve other management fields.

### 7.11 Discovery call status validation

**Test file:**

`validation/discovery-calls.status.validation.api.spec.ts`

**Coverage: 2 scenarios.**

Verifies:

- Anonymous status updates are rejected.
- Authenticated status updates are permitted.

### 7.12 Discovery call input validation

**Test file:**

`validation/discovery-calls.validation.api.spec.ts`

**Coverage: 4 scenarios.**

Verifies:

- Missing email and lead information returns a validation error.
- Invalid email addresses are rejected.
- Invalid meeting types are rejected.
- Invalid meeting durations are rejected.

### 7.13 Lead input validation

**Test file:**

`validation/leads.validation.api.spec.ts`

**Coverage: 3 scenarios.**

Verifies:

- Missing required fields return validation errors.
- Invalid email addresses are rejected.
- Invalid service choices are rejected.

## 8. Regression and smoke testing

Regression tests are located under:

`tests/5-regression/`

**Coverage: 7 scenarios per browser project.**

### 8.1 Critical CRM path

**Test file:**

`critical-path/crm-critical-path.spec.ts`

**Coverage: 1 scenario.**

Verifies that an authenticated user can access the CRM dashboard and Discovery Calls.

### 8.2 Full CRM regression

**Test file:**

`full-regression/crm-full-regression.spec.ts`

**Coverage: 1 scenario.**

Verifies a complete lead workflow:

1. Create a new lead.
2. Review the lead.
3. Qualify the lead.
4. Reload the application.
5. Verify the lead remains available.

### 8.3 Discovery call management regression

**Test file:**

`full-regression/discovery-call-management.spec.ts`

**Coverage: 1 scenario.**

Verifies that discovery call management fields persist after an update and a fresh API read.

### 8.4 Homepage smoke tests

**Test file:**

`smoke/homepage.smoke.spec.ts`

**Coverage: 4 scenarios.**

Verifies:

- The homepage loads successfully.
- Core homepage sections are visible.
- Primary navigation links navigate to the correct sections.
- Legal pages are accessible.

## 9. Authentication setup

**Setup file:**

`tests/auth/auth.setup.ts`

The setup project contains one authentication setup test:

`authenticate CRM user`

It prepares the authenticated browser storage state used by the dependent browser projects.

The setup project is configured as a dependency of Chromium, Firefox and WebKit.

This allows the framework to reuse authenticated browser state rather than requiring every protected CRM test to repeat the initial login process.

## 10. Cross-browser testing strategy

The framework executes the same application test scenarios against:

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

## 11. Test execution and validation commands

Run commands from the `qa-automation` directory.

### List discovered tests

```powershell
npx playwright test --list
```

Lists discovered tests without executing them.

### Run the complete suite

```powershell
npx playwright test --workers=1
```

Executes the test suite using one worker.

### Run Chromium only

```powershell
npx playwright test --project=chromium --workers=1
```

### Run Firefox only

```powershell
npx playwright test --project=firefox --workers=1
```

### Run WebKit only

```powershell
npx playwright test --project=webkit --workers=1
```

### Run API coverage

```powershell
npx playwright test tests/4-api-coverage --workers=1
```

### Run CRM lead management

```powershell
npx playwright test tests/3-crm-lead-management --workers=1
```

### Run regression tests

```powershell
npx playwright test tests/5-regression --workers=1
```

### Open the HTML report

```powershell
npm run report
```

## 12. Coverage boundaries and future opportunities

The current inventory provides meaningful coverage of authentication, CRM workflows, lead management, discovery calls, API validation, and core website functionality.

Test discovery alone does not demonstrate complete application coverage. The following areas should be considered for future expansion where they are relevant to product requirements and risk:

- Additional opportunity lifecycle scenarios.
- More detailed dashboard data and calculation checks.
- Pagination and sorting edge cases.
- Additional API permission and boundary-condition tests.
- Accessibility testing.
- Responsive layout testing across viewport sizes.
- Performance and load testing.
- Broader end-to-end workflows involving multiple CRM features.

These are potential improvements, not claims that the current framework already covers them.

## 13. Coverage summary

The current discovered inventory consists of:

| Coverage area                    | Scenarios |
| -------------------------------- | --------: |
| Authentication and protected CRM |        23 |
| Technology Review integration    |         6 |
| CRM lead management              |        11 |
| API coverage                     |        33 |
| Regression and smoke testing     |         7 |
| **Total application scenarios**  |    **80** |
| Shared authentication setup      |         1 |
| **Total discovered tests**       |   **241** |

The 80 application scenarios are repeated across Chromium, Firefox and WebKit, resulting in 240 browser-specific test executions when the full suite is run, in addition to the shared setup test.

This coverage provides a structured foundation for validating the Victora platform and extending automated quality assurance as new functionality is introduced.

---

**Document:** Test Coverage  
**Project:** Victora Software Technology Ltd  
**Framework:** Playwright with TypeScript
