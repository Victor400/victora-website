# Victora QA Automation — Framework Architecture

**Project:** Victora Software Technology Ltd  
**Repository:** `victora-website`  
**Automation framework:** Playwright with TypeScript  
**Application architecture:** React frontend and Django REST Framework backend

---

## 1. Introduction

The Victora QA Automation Framework is designed as a reusable, maintainable and extensible test automation solution for the Victora website and CRM platform.

Rather than implementing every test as an isolated script, the framework separates common responsibilities into dedicated components.

These include:

- Playwright configuration.
- Browser and API fixtures.
- Authentication utilities.
- API client abstractions.
- Page Object Model classes.
- Reusable test data.
- Feature-based test suites.
- Test reporting and diagnostics.

This separation reduces duplication, makes test behaviour easier to understand and allows new application features to be added without repeatedly rebuilding the underlying automation infrastructure.

## 2. High-level architecture

```mermaid
flowchart TD
    A[Playwright Test Suites] --> B[Custom Fixtures]
    B --> C[Page Objects]
    B --> D[API Client]
    B --> E[Authentication Helpers]
    C --> F[React Frontend]
    D --> G[Django REST API]
    E --> G
    F --> G
    G --> H[Database]
    A --> I[Test Reports and Diagnostics]
```

### Architecture responsibilities

| Layer                  | Responsibility                                 |
| ---------------------- | ---------------------------------------------- |
| Test suites            | Define scenarios, actions and expected results |
| Fixtures               | Provide reusable browser and API resources     |
| Page objects           | Encapsulate user-interface interactions        |
| API client             | Centralise backend API operations              |
| Authentication helpers | Handle reusable authentication workflows       |
| Frontend               | Present application functionality              |
| Backend                | Process business logic and API requests        |
| Database               | Persist application data                       |
| Reporting              | Capture test outcomes and diagnostic evidence  |

## 3. Project directory structure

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
├── playwright.config.ts
├── package.json
├── package-lock.json
├── tsconfig.json
└── .gitignore
```

The directory structure separates reusable framework code from feature-specific tests and supporting documentation.

## 4. Playwright configuration

The central configuration file is:

`playwright.config.ts`

It defines the test environment, browser projects, authentication dependencies, execution settings and reporting behaviour.

### 4.1 Browser projects

The framework uses three browser projects:

| Project  | Browser         |
| -------- | --------------- |
| Chromium | Desktop Chrome  |
| Firefox  | Desktop Firefox |
| WebKit   | Desktop Safari  |

An additional `setup` project performs authentication setup before the browser projects execute.

The browser projects depend on the setup project and use the generated storage state:

`playwright/.auth/crm.json`

This allows authenticated CRM tests to reuse an established browser session instead of repeating the login workflow for every test.

### 4.2 Execution strategy

The configuration enables fully parallel test execution but defaults to one worker.

The worker count is controlled through `PLAYWRIGHT_WORKERS`, with a default of one. CI execution is restricted to one worker.

The configuration also applies:

- Zero retries locally.
- Two retries in CI.
- `forbidOnly` in CI.
- List and HTML reporters.
- Screenshots on failure.
- Trace retention on failure.
- Video retention on failure.

This provides diagnostic evidence while helping to avoid database contention in the local SQLite-backed test environment.

### 4.3 Environment configuration

The configuration loads environment variables from the automation project's `.env` file and then loads the default environment configuration.

Important variables include:

| Variable             | Purpose                             |
| -------------------- | ----------------------------------- |
| `CRM_USERNAME`       | CRM test account username           |
| `CRM_PASSWORD`       | CRM test account password           |
| `API_BASE_URL`       | Backend API base URL                |
| `PLAYWRIGHT_WORKERS` | Optional local worker configuration |
| `CI`                 | Identifies CI execution             |

Credentials and generated authentication state must never be committed.

## 5. Custom Playwright fixtures

Location:

`fixtures/fixtures.ts`

The framework extends Playwright's standard test object to provide reusable API fixtures.

The custom fixture layer exposes four main resources.

### 5.1 `api`

Provides a standard API client using Playwright's request fixture.

It is used for API operations that do not require the authenticated browser session.

### 5.2 `authenticatedApi`

Provides an API client using `page.request`.

This allows API requests to reuse the authenticated browser session and its associated cookies.

It is useful when verifying backend state following an authenticated UI workflow.

### 5.3 `anonymousRequest`

Creates an isolated Playwright API request context with an empty storage state.

This is important for security testing because the context does not inherit the normal authenticated browser session.

The request context is disposed of after use.

### 5.4 `anonymousApi`

Wraps the isolated anonymous request context in the reusable API client.

This makes it possible to test protected endpoints and public workflows without duplicating API request setup.

### Fixture design benefits

- Consistent resource creation.
- Less repeated setup code.
- Clear separation between authenticated and anonymous requests.
- Improved test isolation.
- Easier maintenance of authentication behaviour.

## 6. Authentication architecture

Authentication logic is centralised in:

`helpers/api/apiAuthentication.ts`

The reusable function is:

`authenticateApiRequest(request, credentials)`

It handles the API session authentication sequence.

### Authentication sequence

```mermaid
sequenceDiagram
    participant Test as Playwright Test
    participant Helper as Authentication Helper
    participant API as Django API

    Test->>Helper: Request authentication
    Helper->>API: GET /api/auth/csrf/
    API-->>Helper: CSRF token
    Helper->>API: POST /api/auth/login/
    API-->>Helper: Login response and session
    Helper-->>Test: Return CSRF token
    Test->>API: Authenticated API request
    API-->>Test: Protected resource response
```

The helper:

1. Requests the CSRF endpoint.
2. Checks the response status.
3. Extracts the CSRF token.
4. Submits the login request with the required headers.
5. Checks the login response.
6. Confirms that the login response indicates success.
7. Returns the CSRF token.

Centralising this sequence prevents individual tests from implementing authentication inconsistently.

### Browser authentication

The Playwright setup project is responsible for creating the authenticated storage state used by the Chromium, Firefox and WebKit projects.

The storage-state file is generated during test setup and excluded from version control.

## 7. API client architecture

Location:

`api/apiClient.ts`

The API client provides a reusable abstraction over the backend REST endpoints.

The client accepts a Playwright API request context and exposes application-specific operations.

### Current API operations

| Method                            | Operation | Purpose                                      |
| --------------------------------- | --------- | -------------------------------------------- |
| `createLead()`                    | POST      | Create a lead                                |
| `getLeadDetail()`                 | GET       | Retrieve an individual lead                  |
| `getLeadList()`                   | GET       | Retrieve and filter leads                    |
| `getOpportunityForecast()`        | GET       | Retrieve opportunity forecast data           |
| `getDiscoveryCalls()`             | GET       | Retrieve discovery-call records              |
| `getDiscoveryCallAvailability()`  | GET       | Retrieve booking availability                |
| `createDiscoveryCall()`           | POST      | Submit a discovery-call booking              |
| `updateDiscoveryCallStatus()`     | PATCH     | Update discovery-call status                 |
| `updateDiscoveryCallManagement()` | PATCH     | Update discovery-call management information |

The API base URL is configurable through `API_BASE_URL`.

The default is:

`http://127.0.0.1:8000/api`

### API client design benefits

- Consistent endpoint handling.
- Reduced duplicated request code.
- Centralised headers and URL construction.
- Easier maintenance when endpoints change.
- Clear separation between test scenarios and HTTP implementation.

## 8. Page Object Model

The framework uses dedicated page classes for important application screens.

Location:

`pages/`

Current page objects include:

| Page object               | Responsibility                         |
| ------------------------- | -------------------------------------- |
| `LoginPage.ts`            | CRM login interactions                 |
| `DashboardPage.ts`        | Dashboard interactions                 |
| `CrmNavigationPage.ts`    | CRM navigation                         |
| `PipelinePage.ts`         | Lead pipeline interactions             |
| `OpportunitiesPage.ts`    | Opportunity page interactions          |
| `DiscoveryCallsPage.ts`   | Discovery-call management interactions |
| `TechnologyReviewPage.ts` | Technology Review form interactions    |

### Design principle

Page objects encapsulate reusable UI interactions and selectors.

Test files should focus on:

1. Preparing the scenario.
2. Performing the required actions.
3. Verifying expected behaviour.

The page objects provide the reusable interface through which those interactions occur.

This separation helps prevent the same selectors and interaction sequences from being repeated across multiple tests.

## 9. Test data architecture

Location:

`api/testData.ts`

The framework centralises reusable API test payloads and unique identifier generation.

Current helpers include:

| Helper                        | Purpose                              |
| ----------------------------- | ------------------------------------ |
| `uniqueTestId()`              | Generate a unique test identifier    |
| `uniqueEmail()`               | Generate a unique test email         |
| `validLeadPayload()`          | Build a valid lead payload           |
| `validDiscoveryCallPayload()` | Build a valid discovery-call payload |

UUID-based identifiers help prevent records created by different test cases from colliding.

Additional reusable data and utilities are maintained in:

- `helpers/data/technologyReviewData.ts`
- `helpers/utils/dateUtils.ts`

### Data isolation principles

- Generate unique identifiers for independently created records.
- Avoid relying on fixed test records where uniqueness is required.
- Reuse valid payload builders.
- Override only the fields relevant to an individual scenario.
- Keep credentials separate from ordinary test data.

## 10. Test suite architecture

The test suite is organised by feature and testing responsibility.

| Directory               | Responsibility                                  |
| ----------------------- | ----------------------------------------------- |
| `1-authentication`      | Login and protected CRM                         |
| `2-ui-api-integration`  | Frontend and backend integration                |
| `3-crm-lead-management` | Lead workflows                                  |
| `4-api-coverage`        | API behaviour and validation                    |
| `5-regression`          | Critical paths, full regression and smoke tests |
| `auth`                  | Playwright authentication setup                 |

This organisation makes it easier to execute a particular test area without running the entire suite.

It also helps maintain a clear distinction between browser-level, API-level, integration and regression testing.

## 11. UI and API integration strategy

The framework supports testing at multiple levels.

### UI testing

Verifies what the user sees and does through the browser.

Examples:

- Submitting forms.
- Searching and filtering leads.
- Navigating CRM pages.
- Updating lead status.

### API testing

Verifies backend behaviour directly through HTTP requests.

Examples:

- Retrieving leads.
- Creating records.
- Validating request payloads.
- Testing unauthorised access.
- Verifying error responses.

### UI-to-API integration testing

Verifies that frontend actions produce the expected backend behaviour.

A typical integration test follows this sequence:

1. Prepare the required test data.
2. Perform an action through the browser.
3. Observe the relevant API response.
4. Verify the response.
5. Verify the resulting application state.

This approach helps identify whether a problem originates in the frontend, backend or their integration.

## 12. Security and isolation considerations

The framework includes dedicated authentication and security testing.

Important practices include:

- Use isolated anonymous request contexts for unauthenticated tests.
- Verify access restrictions on protected API endpoints.
- Check that public booking workflows remain available where intended.
- Verify that anonymous users cannot access protected CRM data.
- Check permissions around existing CRM record associations.
- Avoid logging credentials or complete authentication response bodies.
- Keep generated browser authentication state outside version control.

Discovery-call API security decisions and investigation evidence are documented separately in:

`docs/investigations/discovery-call-api-security.md`

## 13. Reporting and diagnostics

The framework uses Playwright's list and HTML reporters.

The HTML report is generated in:

`playwright-report/`

Test results and diagnostic files are stored in:

`test-results/`

Failure diagnostics include:

- Screenshots.
- Execution traces.
- Videos.

These artefacts help reproduce and investigate failures.

## 14. CI/CD architecture

The automation framework integrates with GitHub Actions through:

`.github/workflows/playwright.yml`

The workflow:

1. Installs frontend and automation dependencies.
2. Installs Python backend dependencies.
3. Validates TypeScript.
4. Applies database migrations.
5. Creates a dedicated CRM test user.
6. Installs Playwright browsers.
7. Starts the frontend and backend.
8. Waits for the services to become available.
9. Runs the Playwright suite.
10. Uploads reports and diagnostics.

The CI environment uses dedicated GitHub Actions secrets for authentication and runs tests with a single worker.

The broader repository CI and deployment workflows are documented in `CI_CD.md`.

## 15. Maintainability and extensibility

The architecture is designed to support future application features without requiring major changes to the framework foundation.

New features should generally follow these principles:

1. Add or extend a reusable page object when new UI interactions are required.
2. Extend the API client when a new endpoint needs reusable access.
3. Add test-data builders for reusable payloads.
4. Use existing fixtures where appropriate.
5. Place tests in the relevant feature directory.
6. Add API, UI and integration coverage according to the feature's risk.
7. Run focused tests before full regression.
8. Update coverage and execution documentation.

## 16. Architecture summary

The framework combines reusable Playwright infrastructure with application-specific testing components.

Its key architectural characteristics are:

- TypeScript-based automation.
- Three-browser coverage.
- Reusable custom fixtures.
- Centralised API authentication.
- Reusable API client.
- Page Object Model.
- UUID-based test-data isolation.
- Feature-oriented test organisation.
- UI, API and integration testing.
- Failure diagnostics.
- GitHub Actions integration.

This architecture provides a foundation for expanding automated quality assurance across the Victora platform while keeping the framework structured and maintainable.

---

**Document:** Framework Architecture  
**Project:** Victora Software Technology Ltd  
**Framework:** Playwright with TypeScript
