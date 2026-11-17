# Victora Software — QA Automation Framework

**Project:** Victora Software Technology Ltd  
**Repository:** `victora-website`  
**Automation directory:** `qa-automation`  
**Framework:** Playwright with TypeScript  
**Frontend:** React / Vite  
**Backend:** Django REST Framework  
**CI/CD:** GitHub Actions  
**Browser coverage:** Chromium, Firefox and WebKit

---

## 1. Overview

The Victora QA Automation Framework is a browser and API automation solution designed to verify the functionality, reliability, security and integration of the Victora CRM platform and its supporting website workflows.

The framework was developed progressively, beginning with the initial Playwright setup and website smoke tests before expanding into CRM authentication, lead management, API testing, UI-to-API integration, security testing and full regression coverage.

The objective is to provide repeatable automated verification of critical business workflows and help identify regressions as the application evolves.

The framework supports:

- End-to-end browser testing.
- Cross-browser testing.
- REST API testing.
- Authentication and authorisation testing.
- UI-to-API integration testing.
- Negative and validation testing.
- CRM workflow and regression testing.
- Automated test reporting.
- Continuous integration through GitHub Actions.

## 2. Project objectives

The automation project aims to:

1. Reduce reliance on repetitive manual testing.
2. Verify critical website and CRM functionality.
3. Validate backend API behaviour independently of the user interface.
4. Verify that frontend actions produce the expected backend results.
5. Test authentication, permissions and protected resources.
6. Detect regressions across supported browsers.
7. Improve test reliability through reusable fixtures and isolated test data.
8. Provide actionable failure diagnostics.
9. Integrate automated quality checks into the development workflow.

## 3. Technology stack

| Technology            | Purpose                             |
| --------------------- | ----------------------------------- |
| Playwright            | Browser and API automation          |
| TypeScript            | Test implementation and type safety |
| Node.js               | Automation runtime                  |
| React                 | Frontend application                |
| Vite                  | Frontend development server         |
| Django                | Backend application                 |
| Django REST Framework | REST API                            |
| Python                | Backend runtime and testing         |
| GitHub Actions        | CI/CD automation                    |
| Netlify               | Preview and production deployment   |

## 4. Framework architecture

The automation framework follows a reusable, feature-oriented structure.

```text
qa-automation/
│
├── api/
│   ├── apiClient.ts
│   └── testData.ts
│
├── fixtures/
│   └── fixtures.ts
│
├── helpers/
│   ├── api/
│   │   └── apiAuthentication.ts
│   ├── data/
│   │   └── technologyReviewData.ts
│   └── utils/
│       └── dateUtils.ts
│
├── pages/
│   ├── CrmNavigationPage.ts
│   ├── DashboardPage.ts
│   ├── DiscoveryCallsPage.ts
│   ├── LoginPage.ts
│   ├── OpportunitiesPage.ts
│   ├── PipelinePage.ts
│   └── TechnologyReviewPage.ts
│
├── playwright/
│   └── .auth/
│
├── test-data/
│
├── tests/
│   ├── 1-authentication/
│   ├── 2-ui-api-integration/
│   ├── 3-crm-lead-management/
│   ├── 4-api-coverage/
│   ├── 5-regression/
│   └── auth/
│
├── docs/
│   └── investigations/
│
├── playwright.config.ts
├── package.json
├── package-lock.json
├── tsconfig.json
└── .gitignore
```

### Architectural principles

**Reusable fixtures**

Shared fixtures provide standard API access, authenticated API access and isolated anonymous request contexts.

**API client abstraction**

Common API operations are centralised in `api/apiClient.ts`, reducing duplication across API tests.

**Page Object Model**

Reusable page objects represent important application pages and interactions.

**Centralised authentication**

The authentication helper manages the CSRF and login sequence used by API authentication workflows.

**Test-data isolation**

Unique identifiers and email addresses help prevent collisions between test records.

**Feature-based organisation**

Tests are grouped according to the application feature or testing responsibility.

## 5. Test framework configuration

The Playwright configuration is located at:

`playwright.config.ts`

The framework currently defines four projects:

| Project  | Responsibility         |
| -------- | ---------------------- |
| setup    | Authentication setup   |
| chromium | Chromium browser tests |
| firefox  | Firefox browser tests  |
| webkit   | WebKit browser tests   |

The three browser projects depend on the setup project and use the generated authenticated CRM storage state.

### Execution configuration

- Test directory: `./tests`
- Fully parallel execution enabled.
- Default worker count: 1.
- CI worker count: 1.
- Local retries: 0.
- CI retries: 2.
- CI-only protection against accidental `test.only`.
- List reporter and HTML reporter.
- Screenshots captured on failure.
- Traces retained on failure.
- Videos retained on failure.

The default single-worker configuration helps reduce conflicts when tests share a local SQLite-backed development environment.

The worker count can be configured using `PLAYWRIGHT_WORKERS`, subject to the configuration's CI and validation rules.

## 6. Automated test coverage

The test suite is organised into five principal areas, supported by a separate authentication setup.

### 6.1 Authentication and protected CRM

Location:

`tests/1-authentication/`

Coverage includes:

- CRM login.
- Authenticated access to protected CRM pages.
- Unauthenticated access restrictions.
- Session and storage-state handling.
- Protected CRM workflow verification.

### 6.2 UI-to-API integration

Location:

`tests/2-ui-api-integration/`

Coverage includes:

- Technology Review form submission.
- Frontend submission behaviour.
- Backend API integration.
- Response and persisted-data verification.

### 6.3 CRM lead management

Location:

`tests/3-crm-lead-management/`

Coverage includes:

**Lead creation**

- Creating leads through the CRM interface.
- Form submission and validation.

**Lead details**

- Opening and viewing lead records.
- Navigation and detail verification.

**Lead scoring**

- Lead scoring behaviour and related CRM information.

**Lead search and filtering**

- Searching by name.
- Searching by email.
- Searching by company.
- Filtering by lead status.
- Filtering by lead category.
- Filtering by lead temperature.
- Combining filters.
- Clearing filters.

**Lead status**

- Changing lead status.
- Verifying status updates.
- Checking persistence and related behaviour.

### 6.4 API coverage

Location:

`tests/4-api-coverage/`

Coverage is organised by API responsibility.

| Area           | Coverage                                                             |
| -------------- | -------------------------------------------------------------------- |
| Authentication | Login and access-control behaviour                                   |
| GET            | Lead listing, lead details, discovery calls and opportunity forecast |
| POST           | Lead creation and discovery-call booking                             |
| Negative       | Invalid, unauthorised and rejected requests                          |
| Validation     | Required fields, invalid values and payload validation               |

Discovery-call testing also covers:

- Public booking creation.
- Protected discovery-call listing.
- Discovery-call availability.
- Booking management.
- Status updates.
- Authentication and permission boundaries.
- Anonymous existing-lead association restrictions.

### 6.5 Regression testing

Location:

`tests/5-regression/`

Coverage includes:

- CRM critical-path workflows.
- Full CRM regression.
- Discovery-call management regression.
- Homepage smoke testing.

The purpose is to verify that important existing functionality continues to work as new features and backend changes are introduced.

## 7. API automation architecture

The reusable API client is located at:

`api/apiClient.ts`

It centralises the main API operations used by the automation suite.

Current operations include:

- `createLead()`
- `getLeadDetail()`
- `getLeadList()`
- `getOpportunityForecast()`
- `getDiscoveryCalls()`
- `getDiscoveryCallAvailability()`
- `createDiscoveryCall()`
- `updateDiscoveryCallStatus()`
- `updateDiscoveryCallManagement()`

The client uses the configured API base URL, defaulting to:

`http://127.0.0.1:8000/api`

### Authentication helper

Location:

`helpers/api/apiAuthentication.ts`

The helper centralises the session authentication sequence:

1. Request the CSRF endpoint.
2. Retrieve the CSRF token.
3. Submit the login request.
4. Verify the successful login response.
5. Return the token for subsequent request handling.

### Test fixtures

Location:

`fixtures/fixtures.ts`

The custom Playwright fixtures provide:

| Fixture            | Purpose                                                  |
| ------------------ | -------------------------------------------------------- |
| `api`              | Standard API client using the Playwright request fixture |
| `authenticatedApi` | API client using the authenticated browser session       |
| `anonymousApi`     | API client using an isolated anonymous context           |
| `anonymousRequest` | Anonymous Playwright API request context                 |

Anonymous contexts are particularly important for verifying that protected endpoints do not accidentally inherit an authenticated session.

## 8. Test data management

Location:

`api/testData.ts`

Reusable test-data functions include:

- `uniqueTestId()`
- `uniqueEmail()`
- `validLeadPayload()`
- `validDiscoveryCallPayload()`

Unique identifiers are generated using UUIDs to reduce test-data collisions.

Reusable payload builders make it easier to maintain consistent valid test data while allowing individual tests to override specific fields.

The framework also contains dedicated Technology Review test data and date utilities.

## 9. Installation and configuration

### Prerequisites

Install the following:

- Node.js 24.
- Python 3.13.
- npm.
- Git.
- The backend dependencies specified in `victora-backend/requirements.txt`.

### Install frontend dependencies

From the repository root:

```powershell
npm ci
```

### Install automation dependencies

```powershell
Set-Location .\qa-automation
npm ci
```

### Install Playwright browsers

```powershell
npx playwright install
```

On Linux CI environments, browser system dependencies are installed using:

```bash
npx playwright install --with-deps
```

### Environment configuration

The automation project loads its local environment configuration from `.env`.

The principal CRM authentication variables are:

```text
CRM_USERNAME
CRM_PASSWORD
```

The API base URL can optionally be configured using:

```text
API_BASE_URL
```

The default API base URL is:

`http://127.0.0.1:8000/api`

Never commit credentials, passwords, authentication state or environment files.

The automation `.gitignore` excludes `.env`, generated reports, test results and Playwright authentication state.

## 10. Running the application locally

The backend and frontend must be available when executing tests that interact with the application.

### Backend

From the repository root:

```powershell
Set-Location .\victora-backend
python manage.py migrate
python manage.py runserver 127.0.0.1:8000
```

### Frontend

In a separate terminal from the repository root:

```powershell
npm run dev -- --host 127.0.0.1
```

The default application URLs are:

| Application | URL                         |
| ----------- | --------------------------- |
| Frontend    | `http://127.0.0.1:5173`     |
| Backend API | `http://127.0.0.1:8000/api` |

Ensure the dedicated CRM test account and local environment credentials are configured before running authenticated tests.

## 11. Test execution commands

Run these commands from `qa-automation`.

| Command                    | Purpose                                       |
| -------------------------- | --------------------------------------------- |
| `npm test`                 | Run the Playwright suite                      |
| `npm run test:all`         | Run the suite with one worker                 |
| `npm run test:chromium`    | Run Chromium tests                            |
| `npm run test:firefox`     | Run Firefox tests                             |
| `npm run test:webkit`      | Run WebKit tests                              |
| `npm run test:setup`       | Run authentication setup                      |
| `npm run test:auth`        | Run authentication tests                      |
| `npm run test:integration` | Run UI/API integration tests                  |
| `npm run test:leads`       | Run CRM lead tests                            |
| `npm run test:api`         | Run API coverage                              |
| `npm run test:regression`  | Run regression tests                          |
| `npm run test:critical`    | Run critical-path tests                       |
| `npm run test:list`        | List discovered tests                         |
| `npm run report`           | Open the Playwright report                    |
| `npm run report:open`      | Open the report from its configured directory |

### TypeScript validation

```powershell
npx tsc --noEmit
```

### Full suite

```powershell
npx playwright test --workers=1
```

### Run an individual test file

```powershell
npx playwright test tests/3-crm-lead-management/lead-search/lead-search-filtering.spec.ts --workers=1
```

### Run tests by title

```powershell
npx playwright test --grep "lead search" --workers=1
```

## 12. Reporting and failure diagnostics

The framework uses two reporters:

- Terminal list reporter.
- Playwright HTML reporter.

The HTML report is generated in:

`playwright-report/`

Test results and supporting diagnostic files are stored in:

`test-results/`

The configuration captures:

- Screenshots on failure.
- Execution traces retained on failure.
- Videos retained on failure.

To open the HTML report:

```powershell
npm run report:open
```

When investigating a failure:

1. Identify the failed test and browser project.
2. Read the assertion error and call log.
3. Inspect the screenshot.
4. Open the trace to examine actions, requests and page state.
5. Review relevant backend or frontend logs.
6. Re-run the focused test.
7. Re-run the wider regression suite after the fix.

## 13. CI/CD integration

GitHub Actions workflows are maintained at the repository root:

`.github/workflows/`

### Playwright Tests

Workflow:

`playwright.yml`

Triggers:

- Push to `main`.
- Push to `automation/playwright-framework`.
- Pull requests targeting `main`.
- Manual workflow dispatch.

The workflow:

1. Checks out the repository.
2. Sets up Node.js 24.
3. Sets up Python 3.13.
4. Installs frontend and automation dependencies.
5. Validates TypeScript.
6. Installs backend dependencies.
7. Applies Django migrations.
8. Creates a dedicated CRM test user using GitHub Actions secrets.
9. Installs Playwright browsers and system dependencies.
10. Starts Django and Vite.
11. Waits for the application services.
12. Runs the Playwright suite.
13. Uploads reports and diagnostics as a 30-day artifact.

### Production CI Pipeline

Workflow:

`ci.yml`

Triggers:

- Pull requests.
- Pushes to `main`.

The workflow performs:

- Dependency installation.
- Linting.
- Formatting checks.
- Production build validation.

This workflow is separate from the Playwright browser-testing workflow.

### Netlify Preview Deployment

Workflow:

`deploy-preview.yml`

Runs on pull requests and builds the application before deploying a Netlify preview.

The workflow can publish a preview link in the pull request.

### Netlify Production Deployment

Workflow:

`deploy.yml`

Runs when changes are pushed to `main`.

It builds the application and deploys the production site to Netlify.

### CI/CD security

Credentials are supplied through GitHub Actions secrets rather than hardcoded into workflow files.

The Playwright workflow requires:

- `CRM_USERNAME`
- `CRM_PASSWORD`

Netlify deployment workflows require:

- `NETLIFY_AUTH_TOKEN`
- `NETLIFY_SITE_ID`

## 14. Development history

The framework evolved through successive development stages.

| Stage                      | Development                                                |
| -------------------------- | ---------------------------------------------------------- |
| Initial setup              | Playwright framework initialisation                        |
| Website smoke testing      | Homepage and website smoke coverage                        |
| Form automation            | Technology Review form automation                          |
| CRM authentication         | Login and protected CRM testing                            |
| CRM workflows              | Lead creation, details and scoring                         |
| API automation             | Lead and discovery-call API testing                        |
| Framework refactoring      | Feature-based structure and reusable components            |
| Authentication refactoring | Centralised storage-state authentication                   |
| Integration testing        | UI-to-API verification                                     |
| Security testing           | Discovery-call permissions and negative scenarios          |
| Regression expansion       | Critical-path and full regression coverage                 |
| Test reliability           | Isolated requests, unique test data and persistence checks |
| Lead search and filtering  | Combined UI and API search/filter coverage                 |
| Lead status improvements   | Accessible status controls and stronger regression tests   |

The Git history provides the detailed implementation record.

## 15. Recorded verification results

The following are previously recorded test results from the development work. They are historical evidence and should not be interpreted as a fresh execution result.

| Verification                       |          Recorded result |
| ---------------------------------- | -----------------------: |
| Full Playwright suite              |               241 passed |
| Lead search/filtering targeted run |                19 passed |
| Lead status targeted run           |                 4 passed |
| Django lead backend tests          |                11 passed |
| TypeScript validation              | Passed in a previous run |

The full Playwright result covered Chromium, Firefox and WebKit.

The backend lead tests were executed independently using Django's test runner.

For a new release or major change, rerun the relevant tests and update this section with the date, exact command and actual outcome.

## 16. Engineering practices

The framework follows these practices:

- Prefer accessible selectors such as roles and labels.
- Use reusable fixtures rather than repeating setup logic.
- Centralise common API operations.
- Use isolated contexts for anonymous security tests.
- Generate unique test data.
- Verify both successful and rejected requests.
- Separate UI tests from API-only tests.
- Run focused tests before wider regression.
- Preserve screenshots, traces and videos for failure diagnosis.
- Validate TypeScript before integration.
- Review diffs before committing.
- Never expose credentials or sensitive response data in logs.

## 17. Further documentation

Detailed technical documentation is maintained in the `docs/` directory:

| Document                                                 | Description                                            |
| -------------------------------------------------------- | ------------------------------------------------------ |
| [Framework Architecture](docs/FRAMEWORK_ARCHITECTURE.md) | Framework design, architecture and reusable components |
| [Test Coverage](docs/TEST_COVERAGE.md)                   | Detailed feature and scenario coverage                 |
| [Test Execution](docs/TEST_EXECUTION.md)                 | Installation, configuration and execution instructions |
| [API Testing](docs/API_TESTING.md)                       | API testing architecture, authentication and security  |
| [CI/CD](docs/CI_CD.md)                                   | GitHub Actions workflows and deployment processes      |
| [Test Reports](docs/TEST_REPORTS.md)                     | Reporting, diagnostics and failure investigation       |

### Security investigation

The original discovery-call API security investigation is preserved separately:

[Discovery Call API Security Investigation](docs/investigations/discovery-call-api-security.md)

## This document records the investigation into API authentication, authorisation and security behaviour.

**Project:** Victora Software Technology Ltd  
**Automation framework:** Playwright + TypeScript  
**Purpose:** Reliable, repeatable and maintainable quality assurance for the Victora platform.
