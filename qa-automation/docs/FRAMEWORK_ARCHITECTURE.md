# Victora QA Automation — Framework Architecture

- **Project:** Victora Software Technology Ltd
- **Repository:** `victora-website`
- **Branch:** `automation/playwright-framework`
- **Automation framework:** Playwright with TypeScript
- **Frontend:** React with Vite
- **Backend:** Django REST Framework
- **CI platform:** GitHub Actions
- **Containerisation:** Docker and Docker Compose

---

## 1. Introduction

The Victora QA Automation Framework is a reusable, maintainable and extensible test automation solution developed to validate the Victora website and CRM platform.

The framework is built around Playwright with TypeScript and supports browser-based testing, direct API testing and UI-to-API integration testing.

Rather than implementing every test as an isolated script, the framework separates common responsibilities into dedicated components.

These include:

- Playwright configuration and browser projects.
- Custom browser and API fixtures.
- Browser and API authentication utilities.
- Reusable API client abstractions.
- Page Object Model classes.
- Reusable test data and date utilities.
- Feature-based test suites.
- Test reporting and failure diagnostics.
- Native and Docker-based CI execution.

This separation reduces duplication, makes test behaviour easier to understand and allows new application features to be added without repeatedly rebuilding the underlying automation infrastructure.

The architecture also supports testing across different execution environments, including local development, GitHub Actions and a containerised Docker environment.

## 2. High-level architecture

The framework separates test scenarios from reusable automation infrastructure and the application being tested.

```mermaid
flowchart TD
    A[Playwright Test Suites] --> B[Custom Fixtures]

    B --> C[Page Object Model]
    B --> D[API Client]
    B --> E[Authentication Utilities]

    C --> F[React Frontend]
    D --> G[Django REST API]
    E --> G

    F --> G
    G --> H[Database]

    A --> I[Test Reports and Diagnostics]

    J[Playwright Configuration] --> A
    K[GitHub Actions] --> A
    L[Docker Compose Environment] --> F
    L --> G
    L --> H
```

### 2.1 Architecture responsibilities

| Layer                    | Responsibility                                                                          |
| ------------------------ | --------------------------------------------------------------------------------------- |
| Playwright configuration | Defines browser projects, execution settings, authentication dependencies and reporting |
| Test suites              | Define scenarios, actions and expected results                                          |
| Fixtures                 | Provide reusable browser and API resources                                              |
| Page objects             | Encapsulate user-interface interactions and selectors                                   |
| API client               | Centralises backend API operations                                                      |
| Authentication utilities | Support browser login setup and reusable API authentication                             |
| Frontend                 | Presents application functionality                                                      |
| Backend                  | Processes business logic and API requests                                               |
| Database                 | Persists application data                                                               |
| Reporting                | Captures test outcomes and diagnostic evidence                                          |
| CI/CD                    | Automates workflow validation and test execution                                        |
| Docker Compose           | Provides a containerised application and test environment                               |

## 3. Project directory structure

The automation framework is maintained separately from the React frontend and Django backend within the repository.

```text
victora-website/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── qa-automation/
│   │
│   ├── api/
│   │   ├── apiClient.ts
│   │   ├── testData.ts
│   │   └── types.ts
│   │
│   ├── fixtures/
│   │   └── fixtures.ts
│   │
│   ├── helpers/
│   │   ├── api/
│   │   │   └── apiAuthentication.ts
│   │   ├── data/
│   │   │   └── technologyReviewData.ts
│   │   └── utils/
│   │       └── dateUtils.ts
│   │
│   ├── pages/
│   │   ├── CrmNavigationPage.ts
│   │   ├── DashboardPage.ts
│   │   ├── DiscoveryCallsPage.ts
│   │   ├── LoginPage.ts
│   │   ├── OpportunitiesPage.ts
│   │   ├── PipelinePage.ts
│   │   └── TechnologyReviewPage.ts
│   │
│   ├── playwright/
│   │   └── .auth/
│   │
│   ├── tests/
│   │   ├── 1-authentication/
│   │   ├── 2-ui-api-integration/
│   │   ├── 3-crm-lead-management/
│   │   ├── 4-api-coverage/
│   │   ├── 5-regression/
│   │   └── auth/
│   │       └── auth.setup.ts
│   │
│   ├── docs/
│   │
│   ├── playwright.config.ts
│   ├── package.json
│   ├── package-lock.json
│   ├── tsconfig.json
│   └── Dockerfile
│
├── victora-backend/
│   ├── accounts/
│   ├── config/
│   ├── leads/
│   ├── manage.py
│   └── requirements.txt
│
├── src/
│   └── React application
│
├── docker-compose.yml
├── Dockerfile
├── vite.config.js
└── .gitignore
```

The structure separates:

- Reusable automation infrastructure.
- Application-specific page objects.
- Feature-specific test suites.
- Backend application code.
- Frontend application code.
- Container and CI configuration.
- Technical documentation.

This makes the framework easier to navigate and maintain as the application grows.

## 4. Playwright configuration

The central configuration file is:

`qa-automation/playwright.config.ts`

It defines the test environment, browser projects, authentication dependencies, execution settings and reporting behaviour.

### 4.1 Browser projects

The framework uses three browser projects.

| Project  | Browser         |
| -------- | --------------- |
| Chromium | Desktop Chrome  |
| Firefox  | Desktop Firefox |
| WebKit   | Desktop Safari  |

An additional `setup` project performs browser authentication setup before the browser projects execute.

The three browser projects depend on the setup project and use the generated storage state:

`playwright/.auth/crm.json`

This allows authenticated CRM tests to reuse an established browser session rather than repeating the login workflow for every test.

The setup project is a prerequisite for the authenticated browser projects; it is not a fourth browser engine.

### 4.2 Execution strategy

The configuration enables fully parallel test scheduling while restricting the default worker count to one.

The worker configuration is controlled through:

`PLAYWRIGHT_WORKERS`

The default is one worker. Invalid or less-than-one values also fall back to one worker, and CI execution is restricted to one worker.

The configuration applies the following execution settings:

| Setting         | Behaviour                                           |
| --------------- | --------------------------------------------------- |
| `fullyParallel` | Enables parallel scheduling of tests                |
| `workers`       | Uses the configured worker count, defaulting to one |
| `retries`       | Zero retries locally and two in CI                  |
| `forbidOnly`    | Prevents focused tests from running in CI           |
| `screenshot`    | Captures screenshots on failure                     |
| `trace`         | Retains traces on failure                           |
| `video`         | Retains videos on failure                           |

The one-worker default helps reduce potential database contention in the local SQLite-backed test environment.

### 4.3 Reporting configuration

The framework uses two Playwright reporters:

- List reporter for terminal execution feedback.
- HTML reporter for detailed test results.

The HTML report is written to:

`playwright-report/`

The report is configured with `open: 'never'`, so it is generated without automatically opening a browser.

### 4.4 Environment configuration

The Playwright configuration loads environment variables from the automation project's `.env` file and then loads the default environment configuration.

Important variables include:

| Variable             | Purpose                             |
| -------------------- | ----------------------------------- |
| `CRM_USERNAME`       | CRM test account username           |
| `CRM_PASSWORD`       | CRM test account password           |
| `BASE_URL`           | Frontend application base URL       |
| `API_BASE_URL`       | Backend API base URL                |
| `PLAYWRIGHT_WORKERS` | Optional local worker configuration |
| `CI`                 | Identifies CI execution             |

The default application URLs are:

- Frontend: `http://127.0.0.1:5173`
- API: `http://127.0.0.1:8000/api`

The API client and Playwright browser configuration use separate environment variables because they address different application layers.

Credentials and generated authentication state must never be committed to version control.

## 5. Custom Playwright fixtures

Location:

`qa-automation/fixtures/fixtures.ts`

The framework extends Playwright's standard test object to provide reusable API resources.

The custom fixture layer exposes four main resources.

### 5.1 `api`

Provides an API client using Playwright's standard `request` fixture.

It is used for API operations that do not require the authenticated browser session.

The fixture creates the reusable API client through:

`createApiClient(request)`

### 5.2 `authenticatedApi`

Provides an API client using:

`page.request`

This allows API requests to reuse the authenticated browser context and its associated session cookies.

It is useful when verifying backend state following an authenticated UI workflow.

### 5.3 `anonymousRequest`

Creates an isolated Playwright API request context using an empty storage state.

The context is configured with:

- The API base URL.
- No pre-existing cookies.
- No pre-existing browser origin storage.

The request context is disposed of after the fixture has finished.

This is important for unauthenticated security testing because the request does not inherit the normal authenticated browser session.

### 5.4 `anonymousApi`

Wraps the isolated anonymous request context in the reusable API client.

This allows tests to use the same API methods while remaining unauthenticated.

### 5.5 Fixture design benefits

- Consistent resource creation.
- Less repeated setup code.
- Separation between authenticated and anonymous requests.
- Improved request isolation.
- Reusable API operations.
- Easier maintenance of authentication behaviour.

The custom fixture layer extends API access; Playwright continues to provide its standard browser, page and other built-in fixtures.

## 6. Authentication architecture

The framework uses two complementary authentication mechanisms:

1. Browser authentication for authenticated CRM UI tests.
2. API authentication utilities for direct authenticated API requests.

Keeping these responsibilities separate makes it easier to test both user-facing authentication and backend access behaviour.

### 6.1 Browser authentication

Browser authentication is implemented in:

`qa-automation/tests/auth/auth.setup.ts`

The setup project uses the `LoginPage` page object to authenticate a dedicated CRM test account.

The sequence is:

```mermaid
sequenceDiagram
    participant Setup as Playwright Setup Project
    participant Login as LoginPage
    participant UI as React CRM Frontend
    participant API as Django Backend

    Setup->>Setup: Read CRM_USERNAME and CRM_PASSWORD
    Setup->>Login: Open login page
    Login->>UI: Navigate to /login
    Setup->>Login: Submit credentials
    Login->>UI: Enter username and password
    UI->>API: Submit login request
    API-->>UI: Authentication response
    UI-->>Setup: CRM dashboard
    Setup->>Setup: Verify authenticated dashboard
    Setup->>Setup: Save browser storage state
```

The setup process:

1. Reads `CRM_USERNAME` and `CRM_PASSWORD`.
2. Fails with a clear error if either credential is missing.
3. Opens the CRM login page.
4. Submits the credentials through `LoginPage`.
5. Verifies navigation to the CRM dashboard.
6. Confirms that the CRM dashboard heading is visible.
7. Creates the authentication directory if required.
8. Saves the browser storage state.

The generated file is:

`playwright/.auth/crm.json`

The Chromium, Firefox and WebKit projects reuse this state.

The authentication state is generated during test execution and excluded from version control.

### 6.2 API authentication

Direct API authentication is centralised in:

`qa-automation/helpers/api/apiAuthentication.ts`

The reusable function is:

`authenticateApiRequest(request, credentials)`

It handles the API session authentication sequence.

```mermaid
sequenceDiagram
    participant Test as Playwright API Test
    participant Helper as Authentication Helper
    participant API as Django REST API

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
2. Checks that the response status is HTTP 200.
3. Extracts the CSRF token from the response.
4. Validates that the token is a non-empty string.
5. Submits the login request with the credentials and CSRF header.
6. Checks that the login response is HTTP 200.
7. Confirms that the response indicates successful authentication.
8. Returns the CSRF token.

The helper accepts a Playwright `APIRequestContext` and credentials. It does not itself create the browser storage-state file; that responsibility belongs to the browser setup project.

Centralising the API authentication sequence prevents individual tests from implementing the same CSRF and login workflow inconsistently.

## 7. API client architecture

Location:

`qa-automation/api/apiClient.ts`

The API client provides a reusable abstraction over the Django REST API.

It accepts a Playwright `APIRequestContext` and exposes application-specific operations.

### 7.1 Current API operations

| Method                            | HTTP operation | Purpose                                      |
| --------------------------------- | -------------- | -------------------------------------------- |
| `createLead()`                    | POST           | Create a lead                                |
| `getLeadDetail()`                 | GET            | Retrieve an individual lead                  |
| `getLeadList()`                   | GET            | Retrieve and filter leads                    |
| `getOpportunityForecast()`        | GET            | Retrieve opportunity forecast data           |
| `getDiscoveryCalls()`             | GET            | Retrieve discovery-call records              |
| `getDiscoveryCallAvailability()`  | GET            | Retrieve booking availability                |
| `createDiscoveryCall()`           | POST           | Submit a discovery-call booking              |
| `updateDiscoveryCallStatus()`     | PATCH          | Update discovery-call status                 |
| `updateDiscoveryCallManagement()` | PATCH          | Update discovery-call management information |

The client centralises:

- Endpoint construction.
- HTTP method selection.
- Request payload handling.
- Common JSON request headers.
- Reusable API operations.

The API base URL is configurable through `API_BASE_URL`.

The default is:

`http://127.0.0.1:8000/api`

The API client is designed to keep test scenarios separate from the underlying HTTP request implementation.

### 7.2 API client design benefits

- Consistent endpoint handling.
- Reduced duplicated request code.
- Centralised URL construction.
- Reusable API methods.
- Easier maintenance when endpoints change.
- Clear separation between test scenarios and HTTP implementation.

## 8. Page Object Model

The framework uses dedicated page classes for important application screens.

Location:

`qa-automation/pages/`

Current page objects include:

| Page object               | Responsibility                                        |
| ------------------------- | ----------------------------------------------------- |
| `LoginPage.ts`            | CRM login interactions and login-page assertions      |
| `DashboardPage.ts`        | Dashboard interactions, refresh and quick actions     |
| `CrmNavigationPage.ts`    | Navigation between CRM sections                       |
| `PipelinePage.ts`         | Opportunity pipeline interactions and stage selection |
| `OpportunitiesPage.ts`    | Opportunity section and associated lead navigation    |
| `DiscoveryCallsPage.ts`   | Discovery-call management interactions                |
| `TechnologyReviewPage.ts` | Technology Review form interactions and validation    |

### 8.1 Design principle

Page objects encapsulate reusable UI interactions, selectors and relevant page-level assertions.

Test files should focus on:

1. Preparing the scenario.
2. Performing the required actions.
3. Verifying the expected behaviour.

The page objects provide the reusable interface through which those interactions occur.

For example, `TechnologyReviewPage` centralises form locators, form filling, submission and common validation checks.

This separation helps prevent the same selectors and interaction sequences from being repeated across multiple tests.

## 9. Test data architecture

The framework centralises reusable API test payloads and unique identifier generation.

Primary location:

`qa-automation/api/testData.ts`

Current helpers include:

| Helper                        | Purpose                              |
| ----------------------------- | ------------------------------------ |
| `uniqueTestId()`              | Generate a unique test identifier    |
| `uniqueEmail()`               | Generate a unique test email         |
| `validLeadPayload()`          | Build a valid lead payload           |
| `validDiscoveryCallPayload()` | Build a valid discovery-call payload |

UUID-based identifiers help prevent records created by different test cases from colliding.

Additional reusable data and utilities are maintained in:

- `qa-automation/helpers/data/technologyReviewData.ts`
- `qa-automation/helpers/utils/dateUtils.ts`

### 9.1 Technology Review test data

The Technology Review data module provides:

- `validTechnologyReviewFormData`
- `createTechnologyReviewLeadData()`

These support reusable form data and unique lead data for UI and integration scenarios.

### 9.2 Date utilities

The date utility module provides reusable date handling functions, including:

- `formatDateTime()` for displaying dates using the CRM's en-GB convention.
- `dateDaysFromNow()` for generating calendar dates.
- `isoDateTimeFromNow()` for generating ISO timestamps.
- `isValidDateString()` for validating date strings.

### 9.3 Data isolation principles

- Generate unique identifiers for independently created records.
- Avoid relying on fixed test records where uniqueness is required.
- Reuse valid payload builders.
- Override only the fields relevant to an individual scenario.
- Keep credentials separate from ordinary test data.
- Avoid unnecessary dependencies between test cases.

## 10. Test suite architecture

The test suite is organised by feature and testing responsibility.

Location:

`qa-automation/tests/`

| Directory               | Responsibility                                  |
| ----------------------- | ----------------------------------------------- |
| `1-authentication`      | Login and protected CRM functionality           |
| `2-ui-api-integration`  | Frontend and backend integration                |
| `3-crm-lead-management` | CRM lead workflows                              |
| `4-api-coverage`        | API behaviour, authentication and validation    |
| `5-regression`          | Critical paths, full regression and smoke tests |
| `auth`                  | Playwright browser authentication setup         |

This organisation makes it easier to execute a particular test area without running the entire suite.

It also helps maintain a clear distinction between browser-level, API-level, integration and regression testing.

The browser projects are configured centrally, so test files are discovered and scheduled according to the Playwright project configuration.

## 11. UI and API integration strategy

The framework supports testing at multiple levels.

### 11.1 UI testing

UI tests verify what the user sees and does through the browser.

Examples include:

- Submitting forms.
- Searching and filtering leads.
- Navigating CRM pages.
- Updating lead status.
- Viewing discovery-call information.
- Interacting with the opportunity pipeline.

### 11.2 API testing

API tests verify backend behaviour directly through HTTP requests.

Examples include:

- Retrieving leads.
- Creating records.
- Retrieving discovery-call availability.
- Updating discovery-call information.
- Validating request payloads.
- Testing unauthorised access.
- Verifying error responses.

### 11.3 UI-to-API integration testing

Integration tests verify that frontend actions produce the expected backend behaviour.

A typical integration test follows this sequence:

1. Prepare the required test data.
2. Perform an action through the browser.
3. Observe the relevant API response.
4. Verify the response.
5. Verify the resulting application state, where appropriate.

For example, a Technology Review form can be submitted through the React frontend and the resulting lead independently verified through the API.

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
- Use dedicated test credentials rather than personal or production credentials.

The anonymous request fixture explicitly starts with an empty storage state and disposes of the context after use.

Discovery-call API security decisions and investigation evidence are documented separately in:

`qa-automation/docs/investigations/discovery-call-api-security.md`

## 13. Reporting and diagnostics

The framework uses Playwright's list and HTML reporters.

### 13.1 HTML reporting

The HTML report is generated in:

`qa-automation/playwright-report/`

It provides a detailed view of test execution results.

The report can be opened using the configured npm scripts:

```powershell
npm run report
```

or:

```powershell
npm run report:open
```

### 13.2 Test results and failure diagnostics

Test results and diagnostic files are stored in:

`qa-automation/test-results/`

Failure diagnostics include:

- Screenshots.
- Execution traces.
- Videos.

These artefacts help reproduce and investigate failures.

The configured retention policy is `retain-on-failure` for screenshots, traces and videos.

The GitHub Actions workflows also upload test reports and results as downloadable artefacts.

## 14. CI/CD architecture

The automation framework integrates with GitHub Actions through:

`.github/workflows/playwright.yml`

The workflow contains three jobs:

1. Workflow validation.
2. Native Playwright test execution.
3. Docker Playwright test execution.

The native and Docker test jobs both depend on successful workflow validation. They can then execute independently in parallel.

### 14.1 Workflow validation

The `workflow-validation` job:

- Runs on Ubuntu.
- Downloads Actionlint v1.7.12.
- Validates the repository's GitHub Actions workflow files.

This helps identify workflow configuration problems before the test jobs proceed.

### 14.2 Native Playwright test job

The `test` job runs the application and automation framework directly on the GitHub Actions runner.

Its main steps include:

1. Checks out the repository.
2. Sets up Node.js 24.
3. Sets up Python 3.13.
4. Installs frontend dependencies.
5. Installs Playwright automation dependencies.
6. Validates TypeScript using `npx tsc --noEmit`.
7. Installs Django backend dependencies.
8. Applies database migrations.
9. Creates a dedicated CRM test user.
10. Installs Playwright browsers and system dependencies.
11. Starts the Django backend.
12. Starts the Vite frontend.
13. Waits for the application services to respond.
14. Runs the Playwright test suite.
15. Uploads test reports and diagnostics.

The native job uses GitHub Actions secrets for CRM credentials.

It also uploads the following artefact:

`playwright-results`

This includes:

- Playwright HTML report.
- Playwright test results.
- Django backend log.
- Vite frontend log.

The artefact retention period is 30 days.

### 14.3 Docker Playwright test job

The `docker-test` job runs the application and automation framework using Docker Compose.

It:

1. Checks out the repository.
2. Creates `.env.docker` from GitHub Actions secrets.
3. Validates the Docker Compose configuration.
4. Builds and starts the application services.
5. Creates a dedicated CRM test user inside the backend container.
6. Runs the Playwright QA container.
7. Collects Docker diagnostics if the job fails.
8. Uploads Playwright reports and test results.
9. Cleans up containers, volumes and the temporary environment file.

The Docker job uses the following GitHub Actions secrets:

- `DOCKER_SECRET_KEY`
- `DOCKER_POSTGRES_PASSWORD`
- `CRM_USERNAME`
- `CRM_PASSWORD`

The uploaded Docker artefact is:

`docker-playwright-results`

It includes the Playwright report and test results. Docker service diagnostics are collected in the job logs when the Docker job fails.

The Docker artefact retention period is 30 days.

### 14.4 CI execution architecture

The overall CI dependency structure is:

```mermaid
flowchart TD
    A[GitHub Actions Trigger] --> B[Workflow Validation]
    B --> C[Native Playwright Job]
    B --> D[Docker Playwright Job]

    C --> E[Native Test Results]
    C --> F[Native Report and Logs]

    D --> G[Docker Test Results]
    D --> H[Docker Report and Diagnostics]

    E --> I[GitHub Actions Artefacts]
    F --> I
    G --> I
    H --> I
```

The native and Docker jobs provide two different execution environments for validating the same application and automation framework.

## 15. Docker architecture

The repository includes Docker and Docker Compose configuration to provide a containerised application and test environment.

The main configuration file is:

`docker-compose.yml`

### 15.1 Application services

The Compose configuration defines the following services:

| Service    | Responsibility                                                                |
| ---------- | ----------------------------------------------------------------------------- |
| `db`       | PostgreSQL 16 database                                                        |
| `migrate`  | Applies Django migrations and collects static files                           |
| `backend`  | Runs the Django application                                                   |
| `frontend` | Serves the frontend through the repository's frontend container configuration |
| `qa`       | Runs the Playwright automation suite                                          |

### 15.2 Service dependencies

The application startup sequence is controlled through Docker Compose dependencies and health checks.

The database must become healthy before the migration service runs.

The backend depends on successful migration completion.

The frontend depends on the backend becoming healthy.

The QA service depends on the frontend and backend being healthy.

This ensures the automated tests do not start before the required application services are available.

### 15.3 Docker QA configuration

The QA service uses:

`qa-automation/Dockerfile`

The image is based on the official Playwright image:

`mcr.microsoft.com/playwright:v1.63.0-noble`

The Dockerfile:

1. Sets `/app` as the working directory.
2. Copies the npm package manifests.
3. Installs dependencies using `npm ci`.
4. Copies the automation project into the container.
5. Runs the Playwright test command.

The QA service uses the Docker environment variables:

| Variable       | Docker value or purpose        |
| -------------- | ------------------------------ |
| `CI`           | Enables CI execution behaviour |
| `BASE_URL`     | `http://frontend`              |
| `API_BASE_URL` | `http://frontend/api`          |

The API URL uses the frontend service address so requests can be routed through the containerised frontend configuration.

The Docker QA service is assigned to the Compose `test` profile.

This allows the application services and the QA runner to be managed separately.

### 15.4 Docker test artefacts

The Compose configuration mounts the following directories from the host into the QA container:

- `qa-automation/playwright-report`
- `qa-automation/test-results`

This makes reports and test results available outside the container after execution.

### 15.5 Docker architecture benefits

- Consistent test execution environment.
- Versioned Playwright browser image.
- Isolated application services.
- PostgreSQL-backed containerised application environment.
- Explicit service health checks and dependencies.
- Reproducible local and CI execution.
- Easier collection of test reports and diagnostics.

Docker containerisation is implemented. Kubernetes orchestration is not part of the current architecture.

## 16. Maintainability and extensibility

The architecture is designed to support future application features without requiring major changes to the framework foundation.

New features should generally follow these principles:

1. Add or extend a reusable page object when new UI interactions are required.
2. Extend the API client when a new endpoint needs reusable access.
3. Add test-data builders for reusable payloads.
4. Use existing fixtures where appropriate.
5. Place tests in the relevant feature directory.
6. Add API, UI and integration coverage according to the feature's risk.
7. Run focused tests before full regression.
8. Review failure diagnostics when tests fail.
9. Update coverage and execution documentation.
10. Validate changes through local and CI execution.

The aim is to extend existing reusable components where practical rather than introduce unnecessary duplication.

## 17. Current implementation and future development

The current framework includes:

- Playwright with TypeScript.
- Chromium, Firefox and WebKit browser projects.
- Reusable custom API fixtures.
- Browser authentication setup and storage-state reuse.
- Centralised API authentication helper.
- Reusable API client.
- Page Object Model classes.
- UUID-based test-data generation.
- Date utilities.
- Feature-organised UI, API, integration and regression suites.
- Playwright HTML reporting and failure diagnostics.
- GitHub Actions workflow validation.
- Native Playwright CI execution.
- Docker-based Playwright CI execution.
- Docker Compose application services with PostgreSQL.

Potential future development areas include:

- Kubernetes and container orchestration.
- More advanced CI/CD deployment workflows.
- Expanded API security testing.
- Performance and load testing.
- Additional service-level test coverage.
- More comprehensive test-data lifecycle management.

These are future development opportunities and should not be interpreted as completed framework capabilities.

## 18. Architecture summary

The Victora QA Automation Framework combines reusable Playwright infrastructure with application-specific testing components.

Its key architectural characteristics are:

- TypeScript-based automation.
- Three-browser coverage through Chromium, Firefox and WebKit.
- Reusable custom API fixtures.
- Separate browser and API authentication mechanisms.
- Centralised API client.
- Page Object Model.
- UUID-based test-data generation.
- Reusable date and form-data utilities.
- Feature-oriented test organisation.
- UI, API and UI-to-API integration testing.
- Security and unauthenticated request isolation.
- HTML reporting and failure diagnostics.
- GitHub Actions workflow validation.
- Native and Docker-based CI execution.
- Docker Compose application environment with PostgreSQL.

This architecture provides a structured foundation for expanding automated quality assurance across the Victora platform while keeping the framework reusable, testable and maintainable.

---

- **Repository:** `victora-website`
- **Framework:** Playwright with TypeScript
