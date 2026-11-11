# Victora QA Automation â€” Framework Architecture

- **Project:** Victora Software Technology Ltd
- **Repository:** `victora-website`
- **Branch:** `automation/playwright-framework`
- **Automation framework:** Playwright with TypeScript and Cucumber
- **BDD approach:** Gherkin feature files and TypeScript step definitions
- **Frontend:** React with Vite
- **Backend:** Django REST Framework
- **Database:** SQLite for local development and PostgreSQL 16 in Docker
- **CI platform:** GitHub Actions
- **Containerisation:** Docker and Docker Compose

---

## 1. Introduction

The Victora QA Automation Framework is a reusable, maintainable and extensible test automation solution developed to validate the Victora website and CRM platform.

The framework is built around Playwright with TypeScript and supports browser-based testing, direct API testing, UI-to-API integration testing and Behaviour-Driven Development (BDD).

Rather than implementing every test as an isolated script, the framework separates common responsibilities into dedicated components.

These include:

- Playwright configuration and browser projects.
- Cucumber configuration and Gherkin feature files.
- TypeScript BDD step definitions.
- Custom browser and API fixtures.
- Browser and API authentication utilities.
- Reusable API client abstractions.
- Page Object Model classes.
- Reusable test data and date utilities.
- Feature-based Playwright and BDD test suites.
- Test reporting and failure diagnostics.
- Native and Docker-based CI execution.

This separation reduces duplication, makes test behaviour easier to understand and allows new application features to be added without repeatedly rebuilding the underlying automation infrastructure.

The architecture supports multiple testing approaches:

1. **Playwright automation:** Traditional TypeScript-based browser, API and integration testing.
2. **Cucumber BDD:** Business-readable acceptance scenarios written in Gherkin and implemented through TypeScript step definitions.
3. **Docker execution:** Containerised testing against the application services.
4. **GitHub Actions:** Automated validation and execution of the testing pipelines.

The framework also supports testing across different execution environments, including local development, GitHub Actions and a containerised Docker environment.

The Cucumber implementation reuses existing Playwright page objects and API client functionality rather than introducing a separate browser automation framework. This maintains consistency between conventional automated tests and business-readable acceptance scenarios.

## 2. High-level architecture

The framework separates test scenarios from reusable automation infrastructure and the application being tested.

The architecture contains two complementary test execution approaches: Playwright test suites and Cucumber BDD scenarios.

```mermaid
flowchart TD
    A[Playwright Test Suites] --> B[Custom Fixtures]
    C[Cucumber Gherkin Features] --> D[TypeScript Step Definitions]

    D --> E[Cucumber World and Hooks]
    E --> B

    B --> F[Page Object Model]
    B --> G[API Client]
    B --> H[Authentication Utilities]

    F --> I[React Frontend]
    G --> J[Django REST API]
    H --> J

    I --> J
    J --> K[Database]

    A --> L[Playwright Reports and Diagnostics]
    C --> M[Cucumber Execution Results]

    N[Playwright Configuration] --> A
    O[Cucumber Configuration] --> C

    P[GitHub Actions] --> A
    P --> C

    Q[Docker Compose Environment] --> I
    Q --> J
    Q --> K
    Q --> B
```

### 2.1 Architecture responsibilities

| Layer                    | Responsibility                                                                          |
| ------------------------ | --------------------------------------------------------------------------------------- |
| Playwright configuration | Defines browser projects, execution settings, authentication dependencies and reporting |
| Cucumber configuration   | Defines feature discovery, TypeScript support and BDD execution settings                |
| Playwright test suites   | Define browser, API and integration scenarios                                           |
| Gherkin feature files    | Describe business-readable acceptance scenarios                                         |
| Step definitions         | Translate Gherkin steps into executable TypeScript automation                           |
| Cucumber World and hooks | Provide scenario context and manage browser lifecycle                                   |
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

The following structure represents the main automation components, including the Playwright and Cucumber implementations.

```text
victora-website/
â”‚
â”œâ”€â”€ .github/
â”‚   â””â”€â”€ workflows/
â”‚       â””â”€â”€ playwright.yml
â”‚
â”œâ”€â”€ qa-automation/
â”‚   â”‚
â”‚   â”œâ”€â”€ api/
â”‚   â”‚   â”œâ”€â”€ apiClient.ts
â”‚   â”‚   â”œâ”€â”€ testData.ts
â”‚   â”‚   â””â”€â”€ types.ts
â”‚   â”‚
â”‚   â”œâ”€â”€ fixtures/
â”‚   â”‚   â””â”€â”€ fixtures.ts
â”‚   â”‚
â”‚   â”œâ”€â”€ helpers/
â”‚   â”‚   â”œâ”€â”€ api/
â”‚   â”‚   â”‚   â””â”€â”€ apiAuthentication.ts
â”‚   â”‚   â”œâ”€â”€ data/
â”‚   â”‚   â”‚   â”œâ”€â”€ technologyReviewData.ts
â”‚   â”‚   â”‚   â””â”€â”€ technologyReviewBddData.ts
â”‚   â”‚   â””â”€â”€ utils/
â”‚   â”‚       â””â”€â”€ dateUtils.ts
â”‚   â”‚
â”‚   â”œâ”€â”€ pages/
â”‚   â”‚   â”œâ”€â”€ CrmNavigationPage.ts
â”‚   â”‚   â”œâ”€â”€ DashboardPage.ts
â”‚   â”‚   â”œâ”€â”€ DiscoveryCallsPage.ts
â”‚   â”‚   â”œâ”€â”€ LoginPage.ts
â”‚   â”‚   â”œâ”€â”€ OpportunitiesPage.ts
â”‚   â”‚   â”œâ”€â”€ PipelinePage.ts
â”‚   â”‚   â””â”€â”€ TechnologyReviewPage.ts
â”‚   â”‚
â”‚   â”œâ”€â”€ playwright/
â”‚   â”‚   â””â”€â”€ .auth/
â”‚   â”‚
â”‚   â”œâ”€â”€ tests/
â”‚   â”‚   â”œâ”€â”€ 1-authentication/
â”‚   â”‚   â”œâ”€â”€ 2-ui-api-integration/
â”‚   â”‚   â”œâ”€â”€ 3-crm-lead-management/
â”‚   â”‚   â”œâ”€â”€ 4-api-coverage/
â”‚   â”‚   â”œâ”€â”€ 5-regression/
â”‚   â”‚   â””â”€â”€ auth/
â”‚   â”‚       â””â”€â”€ auth.setup.ts
â”‚   â”‚
â”‚   â”œâ”€â”€ features/
â”‚   â”‚   â””â”€â”€ technology-review/
â”‚   â”‚       â””â”€â”€ technology-review.feature
â”‚   â”‚
â”‚   â”œâ”€â”€ step-definitions/
â”‚   â”‚   â””â”€â”€ technology-review.steps.ts
â”‚   â”‚
â”‚   â”œâ”€â”€ support/
â”‚   â”‚   â”œâ”€â”€ hooks.ts
â”‚   â”‚   â””â”€â”€ world.ts
â”‚   â”‚
â”‚   â”œâ”€â”€ docs/
â”‚   â”‚
â”‚   â”œâ”€â”€ cucumber.cjs
â”‚   â”œâ”€â”€ playwright.config.ts
â”‚   â”œâ”€â”€ package.json
â”‚   â”œâ”€â”€ package-lock.json
â”‚   â”œâ”€â”€ tsconfig.json
â”‚   â””â”€â”€ Dockerfile
â”‚
â”œâ”€â”€ victora-backend/
â”‚   â”œâ”€â”€ accounts/
â”‚   â”œâ”€â”€ config/
â”‚   â”œâ”€â”€ leads/
â”‚   â”œâ”€â”€ manage.py
â”‚   â””â”€â”€ requirements.txt
â”‚
â”œâ”€â”€ src/
â”‚   â””â”€â”€ React application
â”‚
â”œâ”€â”€ docker-compose.yml
â”œâ”€â”€ Dockerfile
â”œâ”€â”€ vite.config.js
â””â”€â”€ .gitignore
```

The structure separates:

- Reusable automation infrastructure.
- Application-specific page objects.
- Playwright test suites.
- Cucumber feature files and step definitions.
- Scenario-specific BDD support components.
- Reusable test data.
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

The Cucumber implementation also uses these page objects, allowing BDD scenarios to share the same application interaction logic as conventional Playwright tests.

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
- `qa-automation/helpers/data/technologyReviewBddData.ts`
- `qa-automation/helpers/utils/dateUtils.ts`

### 9.1 Technology Review test data

The conventional Technology Review data module provides:

- `validTechnologyReviewFormData`
- `createTechnologyReviewLeadData()`

These support reusable form data and unique lead data for UI and integration scenarios.

The BDD-specific Technology Review data module provides data for the Cucumber scenarios and their examples.

Separating the data helpers allows the BDD implementation to organise scenario-specific test data while maintaining consistency with the existing application workflow.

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

The framework organises automated tests by feature and testing responsibility.

### 10.1 Playwright test suites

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

The browser projects are configured centrally, so test files are discovered and scheduled according to the Playwright project configuration.

### 10.2 Cucumber BDD feature suites

Location:

`qa-automation/features/`

The Cucumber implementation organises acceptance scenarios into feature files.

The initial BDD feature is:

`features/technology-review/technology-review.feature`

This feature describes the Technology Review workflow using Gherkin syntax.

The scenarios cover:

- Successful Technology Review submission.
- Required-field validation.
- Invalid email validation.
- Malformed email handling.
- Optional company information.
- Optional website information.
- Dropdown values.
- Backend data integrity.
- Lead creation and retrieval.

The feature uses Scenario Outlines and Examples to cover multiple input variations without duplicating the same scenario structure.

### 10.3 Step definitions

Location:

`qa-automation/step-definitions/`

The current implementation is:

`technology-review.steps.ts`

Step definitions connect Gherkin statements such as Given, When and Then to executable TypeScript automation.

They use the Cucumber World to access the scenario's browser page and API client.

The step definitions reuse the existing `TechnologyReviewPage` and `apiClient` abstractions.

This ensures the BDD layer remains an additional way of expressing and executing tests rather than a separate implementation of the same application interactions.

## 11. Behaviour-Driven Development (BDD) architecture

The framework incorporates Cucumber with TypeScript to support Behaviour-Driven Development.

BDD scenarios are written in Gherkin, providing a business-readable description of expected application behaviour.

Cucumber executes the feature files by matching their steps to TypeScript step definitions.

The implementation uses the existing Playwright automation capabilities and reusable framework components.

### 11.1 BDD technology stack

| Component            | Technology           | Responsibility                           |
| -------------------- | -------------------- | ---------------------------------------- |
| Scenario language    | Gherkin              | Describes business behaviour             |
| BDD execution engine | Cucumber             | Discovers and executes feature scenarios |
| Step definitions     | TypeScript           | Implements Gherkin steps                 |
| Browser automation   | Playwright           | Interacts with the application           |
| Page objects         | Existing POM classes | Encapsulate UI interactions              |
| API operations       | Existing API client  | Verifies backend behaviour               |
| Scenario context     | Cucumber World       | Maintains scenario-specific resources    |
| Lifecycle management | Cucumber hooks       | Starts and closes browser resources      |

The implementation uses:

- `@cucumber/cucumber`
- `tsx`
- `playwright`

### 11.2 BDD project structure

The main BDD components are:

| Component                                 | Responsibility                                           |
| ----------------------------------------- | -------------------------------------------------------- |
| `features/`                               | Stores Gherkin feature files and business scenarios      |
| `step-definitions/`                       | Maps Gherkin steps to TypeScript automation code         |
| `support/world.ts`                        | Provides scenario-specific browser, page and API context |
| `support/hooks.ts`                        | Manages browser lifecycle and failure screenshots        |
| `helpers/data/technologyReviewBddData.ts` | Provides reusable BDD test data                          |
| `cucumber.cjs`                            | Defines Cucumber execution and TypeScript configuration  |

### 11.3 Cucumber configuration

The configuration file is:

`qa-automation/cucumber.cjs`

It defines:

- Feature file discovery.
- TypeScript support through `tsx/cjs`.
- Environment variable loading through `dotenv/config`.
- Support file discovery.
- Step definition discovery.
- Progress formatter output.
- Quiet publication settings.
- Scenario execution behaviour.

The feature files are discovered through:

`features/**/*.feature`

The support and step definition files are loaded from their respective directories.

### 11.4 Scenario World

The World implementation is maintained in:

`qa-automation/support/world.ts`

The World provides a scenario-specific context for browser automation and API verification.

It makes the required browser page and API client available to the step definitions.

This keeps scenario execution context organised and prevents each step definition from independently creating its own browser and API resources.

### 11.5 Hooks and lifecycle management

The hook implementation is maintained in:

`qa-automation/support/hooks.ts`

The hooks manage the scenario lifecycle.

The implementation:

1. Starts the browser for a scenario.
2. Creates the browser context and page.
3. Makes the resources available through the World.
4. Captures a screenshot when a scenario fails.
5. Closes the browser resources after execution.

This provides a consistent setup and cleanup process for the BDD scenarios.

### 11.6 BDD execution flow

A typical BDD scenario follows this sequence:

```mermaid
sequenceDiagram
    participant Runner as Cucumber Runner
    participant Feature as Gherkin Feature
    participant Steps as TypeScript Steps
    participant World as Cucumber World
    participant POM as TechnologyReviewPage
    participant API as Django REST API

    Runner->>Feature: Load feature scenario
    Runner->>World: Initialise scenario context
    World->>World: Create browser and API client

    Runner->>Steps: Execute Given / When / Then
    Steps->>POM: Perform UI interactions
    POM->>POM: Interact with application
    Steps->>API: Verify backend state
    API-->>Steps: Return lead data

    Steps-->>Runner: Complete assertions
    Runner->>World: Execute cleanup hooks
    World->>World: Close browser resources
```

The overall execution sequence is:

1. Cucumber loads the Gherkin feature file.
2. Cucumber identifies the scenario and its steps.
3. The hooks initialise the browser and scenario context.
4. The World provides the page and API client.
5. Cucumber matches each step to a TypeScript step definition.
6. The step definitions interact with the application through existing page objects.
7. API operations verify the expected backend behaviour.
8. Assertions validate the expected results.
9. Failure screenshots are captured when required.
10. Browser resources are closed after scenario execution.

### 11.7 Reuse of existing framework components

The BDD implementation reuses:

- `TechnologyReviewPage.ts`
- `api/apiClient.ts`
- Existing Playwright browser automation capabilities.
- Reusable Technology Review test data.

This provides several benefits:

- Reduced duplication of UI automation code.
- Consistent selectors and interactions.
- Shared API verification logic.
- Consistent application behaviour checks.
- Easier maintenance of both test approaches.
- Ability to extend BDD coverage without creating a second automation framework.

### 11.8 Current BDD coverage

The initial implementation covers the Technology Review workflow.

It includes successful form submission, required-field validation, invalid email handling, optional fields, dropdown values and backend data integrity.

The current feature file expands to:

- **1 Gherkin feature file**
- **19 scenario executions**
- **148 steps**

The 19 scenario executions include examples generated from Scenario Outlines.

The BDD suite currently uses Chromium and is executed separately from the three-browser Playwright project suite.

### 11.9 BDD execution commands

The BDD suite is executed from the `qa-automation` directory.

```powershell
npm run test:bdd
```

A dry run validates feature discovery and step-definition matching without executing the application scenarios.

```powershell
npm run test:bdd -- --dry-run
```

The dry run should report the discovered scenarios and steps as skipped rather than passed because no application actions are executed.

The BDD implementation extends the framework with business-readable acceptance testing while retaining the existing Playwright automation infrastructure.

## 12. UI and API integration strategy

The framework supports testing at multiple levels.

### 12.1 UI testing

UI tests verify what the user sees and does through the browser.

Examples include:

- Submitting forms.
- Searching and filtering leads.
- Navigating CRM pages.
- Updating lead status.
- Viewing discovery-call information.
- Interacting with the opportunity pipeline.

### 12.2 API testing

API tests verify backend behaviour directly through HTTP requests.

Examples include:

- Retrieving leads.
- Creating records.
- Retrieving discovery-call availability.
- Updating discovery-call information.
- Validating request payloads.
- Testing unauthorised access.
- Verifying error responses.

### 12.3 UI-to-API integration testing

Integration tests verify that frontend actions produce the expected backend behaviour.

A typical integration test follows this sequence:

1. Prepare the required test data.
2. Perform an action through the browser.
3. Observe the relevant API response.
4. Verify the response.
5. Verify the resulting application state, where appropriate.

For example, a Technology Review form can be submitted through the React frontend and the resulting lead independently verified through the API.

This approach helps identify whether a problem originates in the frontend, backend or their integration.

### 12.4 BDD UI-to-API verification

The Cucumber implementation also supports business-readable end-to-end verification.

A typical Technology Review BDD scenario can:

1. Open the Technology Review form.
2. Enter valid business information.
3. Submit the form.
4. Verify successful submission.
5. Retrieve the resulting lead through the API.
6. Confirm that the saved backend information matches the expected data.

This combines business-readable acceptance criteria with browser-level and backend verification.

## 13. Security and isolation considerations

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

The Cucumber World also maintains scenario-specific browser and API resources to avoid unnecessary sharing of scenario state.

Discovery-call API security decisions and investigation evidence are documented separately in:

`qa-automation/docs/investigations/discovery-call-api-security.md`

## 14. Reporting and diagnostics

The framework uses Playwright reporting and Cucumber execution output.

### 14.1 Playwright HTML reporting

The Playwright HTML report is generated in:

`qa-automation/playwright-report/`

It provides a detailed view of Playwright test execution results.

The report can be opened using the configured npm scripts:

```powershell
npm run report
```

or:

```powershell
npm run report:open
```

### 14.2 Playwright test results and failure diagnostics

Playwright test results and diagnostic files are stored in:

`qa-automation/test-results/`

Failure diagnostics include:

- Screenshots.
- Execution traces.
- Videos.

These artefacts help reproduce and investigate failures.

The configured retention policy is `retain-on-failure` for screenshots, traces and videos.

The GitHub Actions workflows also upload Playwright reports and test results as downloadable artefacts.

### 14.3 Cucumber execution output

The Cucumber configuration currently uses the progress formatter.

This provides terminal feedback for scenario and step execution.

The current hooks also capture screenshots when scenarios fail.

The BDD suite is not currently configured with a separate HTML report formatter. Its execution results should therefore not be described as a Cucumber HTML report.

### 14.4 Diagnostic strategy

The framework uses different diagnostic mechanisms depending on the test execution engine.

| Test approach  | Diagnostic output                                            |
| -------------- | ------------------------------------------------------------ |
| Playwright     | HTML report, screenshots, traces and videos                  |
| Cucumber       | Progress output and failure screenshots                      |
| Docker         | Container logs, Playwright artefacts and service diagnostics |
| GitHub Actions | Job logs and uploaded workflow artefacts                     |

This allows failures to be investigated at both the application and automation framework levels.

## 15. CI/CD architecture

The automation framework integrates with GitHub Actions through:

`.github/workflows/playwright.yml`

The workflow contains three jobs:

1. Workflow validation.
2. Native Playwright and Cucumber test execution.
3. Docker-based Playwright and Cucumber test execution.

The native and Docker test jobs both depend on successful workflow validation. They can then execute independently in parallel.

Separate production CI, preview deployment and production deployment workflows support the wider application delivery process.

These deployment workflows are distinct from the QA automation workflow described in this document.

### 15.1 Workflow validation

The `workflow-validation` job:

- Runs on Ubuntu.
- Downloads Actionlint v1.7.12.
- Validates the repository's GitHub Actions workflow files.

This helps identify workflow configuration problems before the test jobs proceed.

### 15.2 Native Playwright and Cucumber test job

The `test` job runs the application and automation framework directly on the GitHub Actions runner.

Its main steps include:

1. Checks out the repository.
2. Sets up Node.js 24.
3. Sets up Python 3.13.
4. Installs frontend dependencies.
5. Installs Playwright and Cucumber automation dependencies.
6. Validates TypeScript using `npx tsc --noEmit`.
7. Installs Django backend dependencies.
8. Applies database migrations.
9. Creates a dedicated CRM test user.
10. Installs Playwright browsers and system dependencies.
11. Starts the Django backend.
12. Starts the Vite frontend.
13. Waits for the application services to respond.
14. Runs the Playwright test suite.
15. Runs the Cucumber BDD suite using `npm run test:bdd`.
16. Uploads test reports and diagnostics.

The native job uses GitHub Actions secrets for CRM credentials.

It also uploads the following artefact:

`playwright-results`

This includes the Playwright report, Playwright test results and application logs collected by the workflow.

The artefact retention period is 30 days.

The Cucumber suite runs as an additional test step in the same native job.

### 15.3 Docker Playwright and Cucumber test job

The `docker-test` job runs the application and automation framework using Docker Compose.

It:

1. Checks out the repository.
2. Creates `.env.docker` from GitHub Actions secrets.
3. Validates the Docker Compose configuration.
4. Builds and starts the application services.
5. Creates a dedicated CRM test user inside the backend container.
6. Runs the Playwright QA container.
7. Runs the Cucumber BDD suite inside the QA container.
8. Collects Docker diagnostics if the job fails.
9. Uploads Playwright reports and test results.
10. Cleans up containers, volumes and the temporary environment file.

The Docker job uses the following GitHub Actions secrets:

- `DOCKER_SECRET_KEY`
- `DOCKER_POSTGRES_PASSWORD`
- `CRM_USERNAME`
- `CRM_PASSWORD`

The uploaded Docker artefact is:

`docker-playwright-results`

It includes the Playwright report and test results. Docker service diagnostics are collected in the job logs when the Docker job fails.

The Docker artefact retention period is 30 days.

The Cucumber suite runs using the same QA image and containerised application environment as the Playwright suite.

### 15.4 CI execution architecture

The overall CI dependency structure is:

```mermaid
flowchart TD
    A[GitHub Actions Trigger] --> B[Workflow Validation]

    B --> C[Native Test Job]
    B --> D[Docker Test Job]

    C --> E[Native Playwright Tests]
    C --> F[Native Cucumber BDD Tests]

    D --> G[Docker Playwright Tests]
    D --> H[Docker Cucumber BDD Tests]

    E --> I[Native Test Artefacts]
    F --> I

    G --> J[Docker Test Artefacts]
    H --> J
```

The native and Docker jobs provide two different execution environments for validating the same application and automation framework.

The native pipeline validates the framework directly on the GitHub Actions runner.

The Docker pipeline validates the framework within a containerised environment, including the application services and QA runner.

Successful execution of both pipelines provides confidence that the test suites are not dependent on a single execution environment.

## 16. Docker architecture

The repository includes Docker and Docker Compose configuration to provide a containerised application and test environment.

The main configuration file is:

`docker-compose.yml`

### 16.1 Application services

The Compose configuration defines the following services:

| Service    | Responsibility                                                                |
| ---------- | ----------------------------------------------------------------------------- |
| `db`       | PostgreSQL 16 database                                                        |
| `migrate`  | Applies Django migrations and collects static files                           |
| `backend`  | Runs the Django application                                                   |
| `frontend` | Serves the frontend through the repository's frontend container configuration |
| `qa`       | Runs the Playwright and Cucumber automation suites                            |

### 16.2 Service dependencies

The application startup sequence is controlled through Docker Compose dependencies and health checks.

The database must become healthy before the migration service runs.

The backend depends on successful migration completion.

The frontend depends on the backend becoming healthy.

The QA service depends on the frontend and backend being healthy.

This ensures the automated tests do not start before the required application services are available.

### 16.3 Docker QA configuration

The QA service uses:

`qa-automation/Dockerfile`

The image is based on the official Playwright image:

`mcr.microsoft.com/playwright:v1.63.0-noble`

The Dockerfile:

1. Sets `/app` as the working directory.
2. Copies the npm package manifests.
3. Installs dependencies using `npm ci`.
4. Copies the automation project into the container.
5. Runs the Playwright test command by default.

The QA container also supports Cucumber execution by overriding the default container command with:

`npm run test:bdd`

Both suites use the same QA image, dependencies and containerised application environment.

The QA service uses the Docker environment variables:

| Variable       | Docker value or purpose        |
| -------------- | ------------------------------ |
| `CI`           | Enables CI execution behaviour |
| `BASE_URL`     | `http://frontend`              |
| `API_BASE_URL` | `http://frontend/api`          |

The API URL uses the frontend service address so requests can be routed through the containerised frontend configuration.

The Docker QA service is assigned to the Compose `test` profile.

This allows the application services and the QA runner to be managed separately.

### 16.4 Docker test execution

The default QA container command executes the Playwright suite.

The Cucumber suite can be executed separately using:

```powershell
docker compose --env-file .env.docker -f docker-compose.yml --profile test run --build --rm qa npm run test:bdd
```

This command is intended to be executed from the repository root.

When running from the `qa-automation` directory, the equivalent command is:

```powershell
docker compose --env-file ..\.env.docker -f ..\docker-compose.yml --profile test run --build --rm qa npm run test:bdd
```

This allows both automation approaches to be executed independently inside the same QA container.

### 16.5 Docker test artefacts

The Compose configuration mounts the following directories from the host into the QA container:

- `qa-automation/playwright-report`
- `qa-automation/test-results`

This makes Playwright reports and test results available outside the container after execution.

Cucumber currently provides progress output and failure screenshots rather than a separately configured HTML report.

### 16.6 Docker architecture benefits

- Consistent test execution environment.
- Versioned Playwright browser image.
- Isolated application services.
- PostgreSQL-backed containerised application environment.
- Explicit service health checks and dependencies.
- Reproducible local and CI execution.
- Shared dependencies for Playwright and Cucumber.
- Easier collection of test reports and diagnostics.
- Reduced dependence on the host machine's browser configuration.

Docker containerisation is implemented. Kubernetes orchestration is not part of the current architecture.

## 17. Maintainability and extensibility

The architecture is designed to support future application features without requiring major changes to the framework foundation.

New features should generally follow these principles:

1. Add or extend a reusable page object when new UI interactions are required.
2. Extend the API client when a new endpoint needs reusable access.
3. Add test-data builders for reusable payloads.
4. Use existing fixtures where appropriate.
5. Place Playwright tests in the relevant feature directory.
6. Add Gherkin feature files for suitable business acceptance scenarios.
7. Implement reusable TypeScript step definitions.
8. Reuse existing page objects and API client methods in BDD scenarios.
9. Add API, UI and integration coverage according to the feature's risk.
10. Run focused tests before full regression.
11. Review failure diagnostics when tests fail.
12. Update coverage and execution documentation.
13. Validate changes through local and CI execution.

The aim is to extend existing reusable components where practical rather than introduce unnecessary duplication.

### 17.1 Future BDD development

Potential BDD improvements include:

- Additional Gherkin feature files for CRM workflows.
- Reusable step definitions across application features.
- More comprehensive acceptance criteria.
- Expanded API verification within business scenarios.
- Improved Cucumber reporting.
- Additional scenario tagging and selective execution.
- Broader BDD coverage for critical business processes.

These improvements can extend acceptance testing without duplicating the underlying Playwright framework.

## 18. Current implementation and future development

The current framework includes:

**Automation and browser testing**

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

**Behaviour-Driven Development**

- Cucumber BDD with TypeScript.
- Gherkin feature files.
- Reusable TypeScript step definitions.
- Scenario-specific browser and API context.
- Cucumber hooks for browser lifecycle management.
- Reuse of existing Playwright page objects.
- Reuse of the existing API client.
- Technology Review acceptance scenarios.

**Reporting and diagnostics**

- Playwright HTML reporting.
- Playwright failure screenshots, traces and videos.
- Cucumber progress output.
- Cucumber failure screenshots.
- GitHub Actions artefact uploads.

**CI/CD and containerisation**

- GitHub Actions workflow validation.
- Native Playwright CI execution.
- Native Cucumber CI execution.
- Docker-based Playwright CI execution.
- Docker-based Cucumber CI execution.
- Docker Compose application services with PostgreSQL.
- Separate production CI, preview deployment and production deployment workflows.

### 18.1 Verified testing results

The following results have been recorded during local and CI execution.

| Test suite                      | Execution environment | Result                                |
| ------------------------------- | --------------------- | ------------------------------------- |
| Playwright                      | Local Docker          | 241 passed, 0 failed                  |
| Cucumber BDD                    | Local                 | 19 scenarios passed, 148 steps passed |
| Cucumber BDD                    | Local Docker          | 19 scenarios passed, 148 steps passed |
| Native automated testing        | GitHub Actions        | Successful execution reported         |
| Containerised automated testing | GitHub Actions        | Successful execution reported         |

The Playwright and Cucumber results represent separate test suites and should not be combined into a single test count.

Successful GitHub Actions execution has verified both the native and containerised testing pipelines.

The local Docker execution has also demonstrated that the Playwright suite can run successfully inside the containerised application environment.

The Cucumber suite has independently demonstrated successful execution in both local and Docker environments.

### 18.2 Future development opportunities

Potential future development areas include:

- Kubernetes and container orchestration.
- Advanced CI/CD deployment automation.
- Expanded API security testing.
- Performance and load testing using k6.
- Observability using Prometheus and Grafana.
- Jenkins pipeline integration.
- Additional service-level test coverage.
- More comprehensive test-data lifecycle management.
- Expanded Cucumber acceptance coverage.

These are future development opportunities and should not be interpreted as completed framework capabilities.

## 19. Architecture summary

The Victora QA Automation Framework combines reusable Playwright infrastructure and Cucumber BDD with application-specific testing components.

Its key architectural characteristics are:

- TypeScript-based automation.
- Three-browser coverage through Chromium, Firefox and WebKit.
- Reusable custom API fixtures.
- Separate browser and API authentication mechanisms.
- Centralised API client.
- Page Object Model.
- UUID-based test-data generation.
- Reusable date and form-data utilities.
- Feature-oriented Playwright test organisation.
- Gherkin-based BDD acceptance scenarios.
- Reusable TypeScript step definitions.
- Scenario-specific Cucumber World and hooks.
- Shared page objects and API client across both automation approaches.
- UI, API and UI-to-API integration testing.
- Security and unauthenticated request isolation.
- Playwright HTML reporting and failure diagnostics.
- Cucumber execution output and failure screenshots.
- GitHub Actions workflow validation.
- Native and Docker-based Playwright and Cucumber execution.
- Docker Compose application environment with PostgreSQL.
- Separate production CI and deployment workflows.

The architecture provides a structured foundation for expanding automated quality assurance across the Victora platform while keeping the framework reusable, testable and maintainable.

It also establishes a foundation for future improvements in performance testing, observability, deployment automation and container orchestration.

---

- **Repository:** `victora-website`
- **Branch:** `automation/playwright-framework`
- **Framework:** Playwright with TypeScript and Cucumber
- **BDD approach:** Gherkin and TypeScript step definitions
- **Container platform:** Docker and Docker Compose
- **CI platform:** GitHub Actions
