# Victora QA Automation â€” Test Execution Guide

**Project:** Victora Software Technology Ltd
**Repository:** `victora-website`
**Working branch:** `automation/playwright-framework`
**Automation framework:** Playwright with TypeScript and Cucumber.js
**Primary local environment:** Windows / PowerShell
**CI environment:** GitHub Actions / Ubuntu
**Container environment:** Docker Compose

---

## 1. Introduction

This document explains how to install, configure and execute the Victora QA Automation Framework.

It provides operational instructions for:

- Preparing the local development environment.
- Installing frontend, backend and automation dependencies.
- Configuring environment variables and test credentials.
- Starting the React frontend and Django backend.
- Executing Playwright UI, API and integration tests.
- Executing BDD scenarios using Cucumber and Gherkin.
- Running individual test suites and browser projects.
- Validating TypeScript and Cucumber step definitions.
- Debugging failures.
- Generating and reviewing test reports.
- Running the automation framework through Docker.
- Executing automated tests through GitHub Actions.

The instructions assume that the repository has been cloned locally and that the required development tools are installed.

The framework supports two complementary automation approaches:

1. **Playwright:** Direct browser and API automation using TypeScript.
2. **Cucumber BDD:** Business-readable Gherkin scenarios executed through Cucumber.js and the existing Playwright framework.

Both approaches reuse the existing application and automation infrastructure.

## 2. Prerequisites

The following software is required for local execution:

| Software           | Purpose                                    |
| ------------------ | ------------------------------------------ |
| Node.js            | Frontend and automation runtime            |
| npm                | JavaScript dependency management           |
| Python             | Django backend runtime                     |
| Git                | Source control                             |
| Playwright         | Browser automation                         |
| Cucumber.js        | BDD scenario execution                     |
| Visual Studio Code | Development and test maintenance           |
| PowerShell         | Windows command-line environment           |
| Docker Desktop     | Containerised application and QA execution |

The GitHub Actions workflow currently uses Node.js 24 and Python 3.13. Using compatible versions locally helps maintain consistency with CI.

The project uses:

- React and Vite for the frontend.
- Django REST Framework for the backend.
- SQLite for local development.
- PostgreSQL for the Docker environment.
- Playwright with TypeScript for browser automation.
- Cucumber.js and Gherkin for BDD.
- Chromium, Firefox and WebKit for cross-browser testing.
- Docker Compose for containerised application and test execution.

For Docker-based execution, Docker Desktop with Docker Compose must also be installed and running.

## 3. Repository structure

The relevant project directories are:

```text
victora-website/
â”‚
â”œâ”€â”€ .github/
â”‚   â””â”€â”€ workflows/
â”‚       â”œâ”€â”€ playwright.yml
â”‚       â””â”€â”€ other delivery workflows
â”‚
â”œâ”€â”€ qa-automation/
â”‚   â”œâ”€â”€ api/
â”‚   â”œâ”€â”€ fixtures/
â”‚   â”œâ”€â”€ helpers/
â”‚   â”‚   â””â”€â”€ data/
â”‚   â”œâ”€â”€ pages/
â”‚   â”œâ”€â”€ tests/
â”‚   â”œâ”€â”€ features/
â”‚   â”‚   â””â”€â”€ technology-review/
â”‚   â”‚       â””â”€â”€ technology-review.feature
â”‚   â”œâ”€â”€ step-definitions/
â”‚   â”‚   â””â”€â”€ technology-review.steps.ts
â”‚   â”œâ”€â”€ support/
â”‚   â”‚   â”œâ”€â”€ hooks.ts
â”‚   â”‚   â””â”€â”€ world.ts
â”‚   â”œâ”€â”€ docs/
â”‚   â”œâ”€â”€ playwright/
â”‚   â”œâ”€â”€ playwright.config.ts
â”‚   â”œâ”€â”€ cucumber.cjs
â”‚   â”œâ”€â”€ tsconfig.json
â”‚   â””â”€â”€ package.json
â”‚
â”œâ”€â”€ src/
â”‚
â”œâ”€â”€ victora-backend/
â”‚
â”œâ”€â”€ docker-compose.yml
â”œâ”€â”€ Dockerfile
â”œâ”€â”€ package.json
â”œâ”€â”€ package-lock.json
â””â”€â”€ .venv/
```

The frontend, backend, container configuration and automation framework are maintained within the same repository.

The automation framework is independently managed through `qa-automation/package.json`.

The BDD implementation has its own feature files, step definitions and support configuration. It reuses existing Playwright page objects, API clients and test data rather than maintaining a separate browser automation framework.

## 4. Environment preparation

### 4.1 Open the repository

Open PowerShell and navigate to the repository root:

```powershell
cd C:\Users\olu-a\victora-website
```

### 4.2 Activate the Python virtual environment

If the virtual environment already exists:

```powershell
.\.venv\Scripts\Activate.ps1
```

The terminal should display the virtual environment name:

```text
(.venv) PS C:\Users\olu-a\victora-website>
```

If PowerShell prevents script execution, review the local execution policy before changing it. Do not make unnecessary system-wide security changes.

### 4.3 Install frontend dependencies

From the repository root:

```powershell
npm ci
```

This installs the frontend dependencies using the committed lockfile.

### 4.4 Install backend dependencies

Navigate to the backend:

```powershell
cd .\victora-backend
```

Install the Python requirements:

```powershell
python -m pip install -r requirements.txt
```

Return to the repository root:

```powershell
cd ..
```

### 4.5 Install automation dependencies

Navigate to the automation directory:

```powershell
cd .\qa-automation
```

Install the Playwright, TypeScript and Cucumber dependencies:

```powershell
npm ci
```

The automation package includes the dependencies required for both Playwright and Cucumber execution.

### 4.6 Install Playwright browsers

Install the browser binaries required by the configured projects:

```powershell
npx playwright install
```

The framework uses:

- Chromium.
- Firefox.
- WebKit.

On Windows, `npx playwright install` installs the browser binaries required for local execution. On Linux-based CI environments, the workflow uses `npx playwright install --with-deps` to install browsers and their system dependencies.

## 5. Environment configuration

The automation framework uses environment variables to configure application URLs, authentication and execution settings.

### 5.1 Environment variables

| Variable             | Purpose                                                    |
| -------------------- | ---------------------------------------------------------- |
| `CRM_USERNAME`       | Dedicated CRM test account username                        |
| `CRM_PASSWORD`       | Dedicated CRM test account password                        |
| `BASE_URL`           | Frontend base URL                                          |
| `API_BASE_URL`       | Backend API base URL                                       |
| `PLAYWRIGHT_WORKERS` | Optional local Playwright worker count                     |
| `CI`                 | Identifies CI execution and activates CI-specific settings |
| `CUCUMBER_HEADLESS`  | Controls headless browser execution for Cucumber           |

The default local URLs are:

| Service        | Default URL                 |
| -------------- | --------------------------- |
| React frontend | `http://127.0.0.1:5173`     |
| Django backend | `http://127.0.0.1:8000`     |
| Backend API    | `http://127.0.0.1:8000/api` |

The Playwright configuration loads environment variables from `qa-automation/.env`.

The API client independently defaults `API_BASE_URL` to the local Django API URL.

The Cucumber configuration also loads the environment configuration required by its execution path.

### 5.2 Create the local environment file

From the repository root, create or update:

`qa-automation/.env`

Example configuration:

```dotenv
CRM_USERNAME=your_test_username
CRM_PASSWORD=your_test_password
BASE_URL=http://127.0.0.1:5173
API_BASE_URL=http://127.0.0.1:8000/api
PLAYWRIGHT_WORKERS=1
CUCUMBER_HEADLESS=false
```

Replace the example credentials with the credentials for a dedicated local CRM test account.

For local interactive Cucumber debugging, headless execution can be disabled where supported by the Cucumber configuration.

Do not use personal or production credentials for automated testing.

### 5.3 Authentication requirements

The framework contains an authentication setup project for Playwright CRM tests.

Before the authenticated CRM tests can execute:

1. The Django backend must be running.
2. The frontend must be accessible.
3. A valid CRM test account must exist.
4. `CRM_USERNAME` and `CRM_PASSWORD` must be available to the test process.

The setup test authenticates the CRM account and saves the browser session state to:

```text
playwright/.auth/crm.json
```

The Chromium, Firefox and WebKit projects depend on the setup project and use the generated authentication state.

The authentication state is generated during execution and should not be committed to source control.

The Cucumber Technology Review scenarios use their own browser lifecycle hooks and do not replace the existing Playwright authentication setup project.

### 5.4 Security requirements

- Never commit `.env` files.
- Never include real credentials in documentation.
- Never share passwords or authentication tokens in test reports.
- Use dedicated test accounts rather than personal accounts.
- Keep generated browser authentication state out of version control.
- Store CI credentials in GitHub Actions secrets.
- Do not use production credentials or production customer data for test execution.

## 6. Starting the application locally

The frontend and backend must be running before executing browser tests.

Start each service in a separate PowerShell terminal.

### 6.1 Start the Django backend

Open a new PowerShell terminal.

Navigate to the repository root:

```powershell
cd C:\Users\olu-a\victora-website
```

Activate the Python virtual environment:

```powershell
.\.venv\Scripts\Activate.ps1
```

Navigate to the backend:

```powershell
cd .\victora-backend
```

Apply database migrations if required:

```powershell
python manage.py migrate
```

Start the Django development server:

```powershell
python manage.py runserver 127.0.0.1:8000
```

The backend should be accessible at:

```text
http://127.0.0.1:8000
```

Keep this terminal running.

### 6.2 Start the React frontend

Open another PowerShell terminal.

Navigate to the repository root:

```powershell
cd C:\Users\olu-a\victora-website
```

Start the Vite development server:

```powershell
npm run dev
```

The frontend should be accessible at:

```text
http://127.0.0.1:5173
```

Keep this terminal running.

The Vite development configuration proxies `/api` requests to the Django backend at `http://127.0.0.1:8000`.

### 6.3 Verify application availability

Before running the tests, confirm that:

- Django starts without errors.
- Vite starts without errors.
- The frontend loads in a browser.
- The CRM login page is accessible.
- The backend API responds.
- The dedicated CRM test account can authenticate.

The API CSRF endpoint can be used as a basic backend availability check:

```powershell
Invoke-WebRequest http://127.0.0.1:8000/api/auth/csrf/
```

A successful HTTP response confirms that the endpoint is responding. It does not, by itself, confirm that CRM authentication is working.

## 7. Running Playwright tests

Open a third PowerShell terminal.

Navigate to the automation directory:

```powershell
cd C:\Users\olu-a\victora-website\qa-automation
```

The Playwright commands in this guide should be executed from this directory.

### 7.1 Discover available tests

List the tests without executing them:

```powershell
npx playwright test --list
```

This is useful for checking test discovery and confirming that the expected projects and test files are configured.

Test discovery does not execute the tests and should not be reported as a successful test run.

### 7.2 Run the complete test suite

Execute the complete configured suite:

```powershell
npx playwright test --workers=1
```

The suite includes:

- Authentication and protected CRM functionality.
- Technology Review UI/API integration.
- CRM lead management.
- API coverage.
- Regression tests.
- Homepage smoke tests.

The configured default is one worker. This helps reduce database contention in the local SQLite environment.

The Playwright configuration also sets one worker in CI.

### 7.3 Authentication setup execution

The setup project is configured as a dependency of the Chromium, Firefox and WebKit projects.

When a dependent browser project runs, Playwright runs the setup project first where required.

To run the authentication setup project explicitly:

```powershell
npm run test:setup
```

This command requires the application to be running and valid CRM credentials to be configured.

## 8. Running specific browser projects

The framework supports Chromium, Firefox and WebKit.

Run an individual browser project when investigating browser-specific failures or validating a particular browser.

### 8.1 Chromium

```powershell
npx playwright test --project=chromium --workers=1
```

### 8.2 Firefox

```powershell
npx playwright test --project=firefox --workers=1
```

### 8.3 WebKit

```powershell
npx playwright test --project=webkit --workers=1
```

The browser projects use the shared authentication setup dependency.

The API tests are also included in the configured browser projects. Therefore, a browser-project execution should not be interpreted as containing only browser-interaction tests.

## 9. Running individual test areas

The automation framework provides npm scripts for commonly used test groups.

Run these commands from `qa-automation`.

| Script                     | Purpose                                                       |
| -------------------------- | ------------------------------------------------------------- |
| `npm test`                 | Run the Playwright suite using the configured worker settings |
| `npm run test:all`         | Run the complete suite with one worker                        |
| `npm run test:chromium`    | Run Chromium tests                                            |
| `npm run test:firefox`     | Run Firefox tests                                             |
| `npm run test:webkit`      | Run WebKit tests                                              |
| `npm run test:setup`       | Run the authentication setup project                          |
| `npm run test:auth`        | Run authentication tests                                      |
| `npm run test:integration` | Run UI/API integration tests                                  |
| `npm run test:leads`       | Run CRM lead-management tests                                 |
| `npm run test:api`         | Run API tests                                                 |
| `npm run test:regression`  | Run regression tests                                          |
| `npm run test:critical`    | Run the critical CRM workflow                                 |
| `npm run test:list`        | List discovered tests                                         |
| `npm run report`           | Open the latest HTML report                                   |

### 9.1 Run API tests

```powershell
npm run test:api
```

### 9.2 Run lead-management tests

```powershell
npm run test:leads
```

### 9.3 Run authentication tests

```powershell
npm run test:auth
```

### 9.4 Run UI/API integration tests

```powershell
npm run test:integration
```

### 9.5 Run regression tests

```powershell
npm run test:regression
```

### 9.6 Run the critical CRM workflow

```powershell
npm run test:critical
```

These scripts provide focused execution paths during feature development and defect investigation.

## 10. Running individual test files

A specific test file can be executed directly.

For example, run the lead status tests:

```powershell
npx playwright test tests/3-crm-lead-management/lead-status/lead-status.spec.ts --workers=1
```

Run the lead search and filtering tests:

```powershell
npx playwright test tests/3-crm-lead-management/lead-search/lead-search-filtering.spec.ts --workers=1
```

Run the discovery call API tests:

```powershell
npx playwright test tests/4-api-coverage/post/discovery-calls.post.api.spec.ts --workers=1
```

This approach is useful during development because it allows a focused test run before executing the wider regression suite.

## 11. Running BDD / Cucumber tests

The framework includes a separate BDD execution path using Cucumber.js and Gherkin.

BDD scenarios describe application behaviour in a business-readable format. Cucumber executes these scenarios using TypeScript step definitions, which interact with the existing Playwright page objects and API client.

The current BDD implementation focuses on the Technology Review submission journey.

### 11.1 BDD implementation structure

The main implementation files are:

| Component              | Location                                               |
| ---------------------- | ------------------------------------------------------ |
| Cucumber configuration | `cucumber.cjs`                                         |
| Gherkin feature        | `features/technology-review/technology-review.feature` |
| Step definitions       | `step-definitions/technology-review.steps.ts`          |
| Browser hooks          | `support/hooks.ts`                                     |
| Cucumber World         | `support/world.ts`                                     |
| BDD test data          | `helpers/data/technologyReviewBddData.ts`              |
| Shared page object     | `pages/TechnologyReviewPage.ts`                        |
| Shared API client      | `api/apiClient.ts`                                     |

The implementation reuses existing framework components rather than duplicating the Technology Review page object or API functionality.

### 11.2 Validate TypeScript before execution

From `qa-automation`, run:

```powershell
npx tsc --noEmit
```

This checks the TypeScript implementation without generating JavaScript output.

### 11.3 Run a Cucumber dry-run

Before executing the scenarios, validate feature discovery and step-definition matching:

```powershell
npm run test:bdd -- --dry-run
```

A successful dry-run should recognise:

- 19 scenarios.
- 148 steps.

A dry-run does not execute the browser interactions. Scenarios and steps are skipped by design.

Use this command to identify missing, undefined or ambiguous step definitions before a full execution.

### 11.4 Execute all BDD scenarios

Run the complete Cucumber suite:

```powershell
npm run test:bdd
```

The current verified result is:

| Result            | Count |
| ----------------- | ----: |
| Scenarios passed  |    19 |
| Steps passed      |   148 |
| Scenario failures |     0 |

### 11.5 Execute validation scenarios by tag

The validation scenarios can be selected using the configured Gherkin tag:

```powershell
npm run test:bdd -- --tags "@validation"
```

This is useful when investigating input validation behaviour without executing the complete BDD feature.

### 11.6 BDD scenario coverage

The Technology Review feature includes scenarios for:

- Successful Technology Review submissions.
- Required-field validation.
- Invalid email address rejection.
- Multiple malformed email address examples.
- Optional website submission.
- Invalid website URL rejection.
- Optional company name submission.
- Alternative valid dropdown selections.
- Backend lead creation and persistence.
- Independent API verification of submitted lead information.

Scenario outlines are used where appropriate to test multiple invalid input examples without duplicating step definitions.

### 11.7 Browser lifecycle and failure evidence

The Cucumber support hooks manage the browser lifecycle for scenario execution.

The implementation:

- Starts a browser for scenario execution.
- Creates the browser context and page.
- Makes the browser available to step definitions through the custom World.
- Closes browser resources after scenario execution.
- Captures and attaches a screenshot when a scenario fails.

Failure screenshots provide visual evidence of the browser state at the point of failure.

### 11.8 BDD reporting

The current Cucumber configuration uses terminal progress output.

Failure screenshots are attached to failed scenarios through the Cucumber hooks.

A separate Cucumber HTML or JSON report has not yet been implemented. This remains a future reporting improvement.

The Playwright HTML report and Cucumber terminal output are separate reporting mechanisms.

## 12. TypeScript validation

The automation framework uses TypeScript.

To check for TypeScript errors without generating JavaScript output:

```powershell
npx tsc --noEmit
```

The command uses the automation project's `tsconfig.json`.

Run this validation after making changes to:

- Fixtures.
- API clients.
- Page objects.
- Authentication helpers.
- Test data.
- Test specifications.
- Cucumber step definitions.
- Cucumber support files.
- Shared automation utilities.

The GitHub Actions native Playwright job also runs TypeScript validation before executing the tests.

## 13. Debugging failed tests

Playwright provides several debugging options.

### 13.1 Run with the Playwright Inspector

```powershell
npx playwright test --debug
```

This opens the Playwright debugging interface and allows test execution to be inspected interactively.

### 13.2 Debug a specific test file

```powershell
npx playwright test tests/3-crm-lead-management/lead-status/lead-status.spec.ts --debug
```

### 13.3 Run in headed mode

```powershell
npx playwright test --headed --workers=1
```

This opens the browser during execution so that interactions can be observed.

### 13.4 Run with detailed list output

```powershell
npx playwright test --reporter=list --workers=1
```

This displays a readable list of test execution results in the terminal.

### 13.5 Run a specific test by title

Use `-g` to filter tests by title:

```powershell
npx playwright test -g "lead status" --workers=1
```

The search text should match part of the relevant test title.

### 13.6 Debug Cucumber scenarios

Run the complete BDD suite:

```powershell
npm run test:bdd
```

For a smaller investigation, run the validation scenarios:

```powershell
npm run test:bdd -- --tags "@validation"
```

Use the terminal output to identify the failing feature, scenario and step.

For browser-related failures, review the screenshot attached to the failed scenario.

For failures involving submitted lead information, investigate both the browser interaction and the backend API verification.

A useful debugging sequence is:

1. Confirm that the frontend and backend are available.
2. Run the Cucumber dry-run to verify step discovery.
3. Run the affected scenario or tag-filtered group.
4. Review the failing step and terminal output.
5. Inspect the attached failure screenshot.
6. Check the Technology Review page object and test data.
7. Verify the corresponding backend API response.
8. Re-run the affected scenario and the full BDD suite.

## 14. Test reports and diagnostic artefacts

The framework uses Playwright's list and HTML reporters.

Cucumber currently provides terminal progress output and failure screenshot attachments.

### 14.1 Playwright HTML report

After Playwright test execution, the HTML report is generated in:

```text
playwright-report/
```

Open the latest report:

```powershell
npm run report
```

The report provides information about:

- Passed tests.
- Failed tests.
- Skipped tests.
- Execution duration.
- Test errors.
- Browser project results.
- Available test attachments.

The report is configured not to open automatically after execution.

### 14.2 Playwright test results

Playwright test output and diagnostic artefacts are stored in:

```text
test-results/
```

The framework is configured to retain the following evidence on failure:

- Screenshots.
- Execution traces.
- Videos.

These artefacts help investigate failed interactions, browser errors and unexpected application behaviour.

### 14.3 Trace inspection

Playwright traces can be inspected using:

```powershell
npx playwright show-trace ".\test-results\path-to-trace.zip"
```

Replace the example filename with the actual trace file generated by the failed test.

The trace viewer provides information about:

- Browser actions.
- Locator interactions.
- Network activity.
- Page snapshots.
- Console messages.
- Test execution steps.

### 14.4 Cucumber failure screenshots

Cucumber failure screenshots are attached by the scenario hooks.

Review the terminal output and the failed scenario's attachments to investigate the browser state.

These screenshots are separate from the Playwright `test-results` and HTML report output.

### 14.5 Cucumber HTML and JSON reports

A dedicated Cucumber HTML or JSON report is not currently configured.

This is recorded as a future enhancement. The current Cucumber output should be described as terminal progress output with failure screenshot attachments, not as a separate HTML report.

## 15. Common troubleshooting

### 15.1 Frontend connection refused

**Possible cause:** The Vite development server is not running.

**Resolution:**

From the repository root:

```powershell
npm run dev
```

Confirm that the frontend is available at:

```text
http://127.0.0.1:5173
```

### 15.2 Backend connection refused

**Possible cause:** Django is not running or is using a different port.

**Resolution:**

From `victora-backend`:

```powershell
python manage.py runserver 127.0.0.1:8000
```

Confirm that the backend is available at:

```text
http://127.0.0.1:8000
```

### 15.3 Authentication failures

**Possible causes:**

- Missing CRM credentials.
- Incorrect username or password.
- CRM test account does not exist.
- Authentication endpoint failure.
- Frontend or backend unavailable.
- Stale browser authentication state.

**Resolution:**

1. Check the `qa-automation/.env` configuration.
2. Confirm that `CRM_USERNAME` and `CRM_PASSWORD` are set.
3. Verify that the dedicated CRM test account exists.
4. Confirm that the frontend and backend are running.
5. Run the authentication setup project.
6. Review the authentication response without exposing credentials.
7. If necessary, remove the generated local authentication state and rerun the setup project.

The generated authentication state is stored in:

```text
playwright/.auth/crm.json
```

### 15.4 Browser binaries missing

Install the required Playwright browsers:

```powershell
npx playwright install
```

### 15.5 SQLite database contention

**Possible cause:** Multiple tests are attempting database operations simultaneously.

**Resolution:**

Run the suite with one worker:

```powershell
npx playwright test --workers=1
```

The framework defaults to one worker locally and also restricts CI execution to one worker.

### 15.6 Test discovery returns unexpected results

Check the discovered test list:

```powershell
npx playwright test --list
```

Review:

- `playwright.config.ts`
- Test file naming.
- Project configuration.
- Setup project dependencies.
- Test directory structure.

### 15.7 TypeScript validation fails

Run:

```powershell
npx tsc --noEmit
```

Review the reported file and line number.

Check for:

- Incorrect imports.
- Missing types.
- Invalid fixture definitions.
- Incorrect function arguments.
- Type mismatches in test data or API responses.

### 15.8 Cucumber reports undefined or ambiguous steps

Run:

```powershell
npm run test:bdd -- --dry-run
```

Review:

- Gherkin step wording.
- TypeScript step definitions.
- Cucumber configuration.
- Step-definition imports.
- Feature file discovery.

A successful dry-run should recognise the configured scenarios and steps without undefined or ambiguous step definitions.

### 15.9 Cucumber browser execution fails

Check:

- The frontend is running.
- `BASE_URL` is correct.
- The browser can be launched.
- The Cucumber hooks are executing correctly.
- The headless setting is appropriate for the environment.
- The failure screenshot and terminal output.

For CI execution, `CUCUMBER_HEADLESS` is configured as `true`.

### 15.10 HTML report is unavailable

Confirm that a Playwright test execution has generated the report.

From `qa-automation`, run:

```powershell
npx playwright test --workers=1
```

Then open the report:

```powershell
npm run report
```

If the report directory is missing, review the terminal output for test execution or reporter errors.

## 16. Docker-based execution

The repository also supports containerised application and QA execution through Docker Compose.

Docker execution uses the repository's:

- `docker-compose.yml`
- Root `Dockerfile`
- `victora-backend` Dockerfile
- `qa-automation/Dockerfile`

The Docker Compose configuration includes:

- PostgreSQL database service.
- Django backend service.
- React frontend served through the containerised web server.
- Database migration service.
- Playwright QA service.

The QA container supports both Playwright and Cucumber execution.

Its default command runs Playwright. Cucumber is explicitly invoked using the `test:bdd` npm script.

Unlike the local Windows development environment, the Docker environment uses PostgreSQL and container service names for internal communication.

### 16.1 Prepare Docker environment variables

Create a root-level file named:

```text
.env.docker
```

The file must contain the variables required by `docker-compose.yml`.

Example:

```dotenv
SECRET_KEY=replace_with_a_local_secret_key
DEBUG=False
POSTGRES_DB=victora
POSTGRES_USER=victora
POSTGRES_PASSWORD=replace_with_a_secure_local_password
CRM_USERNAME=your_test_username
CRM_PASSWORD=your_test_password
```

Use dedicated local test credentials and secure values. Do not commit this file.

### 16.2 Validate Docker Compose configuration

From the repository root:

```powershell
docker compose --env-file .env.docker -f docker-compose.yml --profile test config --quiet
```

This checks the resolved Compose configuration before starting the services.

### 16.3 Build and start the application services

```powershell
docker compose --env-file .env.docker -f docker-compose.yml --profile test up --build -d frontend
```

The frontend service depends on the backend, which depends on successful database migration and database health checks.

### 16.4 Create the dedicated CRM test account

The QA setup requires a valid CRM user in the Docker database.

Create the user through the Django application using the credentials configured in `.env.docker`.

For example, from the repository root:

```powershell
docker compose --env-file .env.docker -f docker-compose.yml exec -T backend python manage.py shell -c "import os; from django.contrib.auth.models import User; username=os.environ['CRM_USERNAME']; password=os.environ['CRM_PASSWORD']; user, created=User.objects.get_or_create(username=username, defaults={'email':'playwright-docker@example.test','is_staff':False,'is_superuser':False}); user.email='playwright-docker@example.test'; user.is_staff=False; user.is_superuser=False; user.set_password(password); user.save(); print('Dedicated Docker CRM test user is ready.')"
```

This creates or updates the dedicated non-staff test user using the environment variables supplied to the backend container.

### 16.5 Execute Playwright tests in Docker

Run the QA service:

```powershell
docker compose --env-file .env.docker -f docker-compose.yml --profile test run --build --rm qa
```

The QA container uses the internal frontend address and API route configured in Docker Compose.

The Docker environment sets:

```text
BASE_URL=http://frontend
API_BASE_URL=http://frontend/api
```

These addresses are for communication between containers and should not be substituted for the local Windows browser URLs.

### 16.6 Execute Cucumber BDD tests in Docker

The same QA container can execute the Cucumber suite.

Run:

```powershell
docker compose --env-file .env.docker -f docker-compose.yml --profile test run --build --rm qa npm run test:bdd
```

This command:

1. Builds the QA image where required.
2. Starts the QA container using the Docker Compose test profile.
3. Executes the `test:bdd` npm script inside the container.
4. Runs the Gherkin scenarios against the containerised application.
5. Returns the Cucumber execution results to the terminal.
6. Removes the temporary QA container after execution.

The Docker BDD execution has been verified with:

| Result           | Count |
| ---------------- | ----: |
| Scenarios passed |    19 |
| Steps passed     |   148 |

### 16.7 Review Docker execution results

The Docker Compose configuration mounts the Playwright report and test-results directories back into the local `qa-automation` directory.

Review:

```text
qa-automation/playwright-report/
qa-automation/test-results/
```

Cucumber currently reports its execution through terminal progress output and failure screenshot attachments. It does not generate a separate HTML report.

To inspect service status:

```powershell
docker compose --env-file .env.docker -f docker-compose.yml ps -a
```

To inspect application logs:

```powershell
docker compose --env-file .env.docker -f docker-compose.yml logs --no-color
```

### 16.8 Stop Docker services

When testing is complete:

```powershell
docker compose --env-file .env.docker -f docker-compose.yml down
```

To remove the Docker database volume as well:

```powershell
docker compose --env-file .env.docker -f docker-compose.yml down --volumes --remove-orphans
```

**Important:** Removing volumes deletes the persisted Docker PostgreSQL test database. Only use the second command when that data can safely be discarded.

Remove the local Docker environment file when it is no longer required:

```powershell
Remove-Item .\.env.docker
```

## 17. Recommended local execution workflow

A recommended development workflow is:

1. Navigate to the repository root.
2. Activate the Python virtual environment.
3. Confirm that frontend and automation dependencies are installed.
4. Configure the local QA environment variables.
5. Start the Django backend.
6. Start the React frontend.
7. Confirm that both services are accessible.
8. Run TypeScript validation.
9. Discover the available Playwright tests.
10. Execute the affected Playwright test file.
11. Run the relevant Playwright feature suite.
12. Run the complete Playwright suite when appropriate.
13. Execute a Cucumber dry-run.
14. Run the affected BDD scenarios.
15. Execute the full BDD suite.
16. Review the Playwright HTML report.
17. Investigate failures using screenshots, traces and videos.
18. Review Cucumber failure screenshots and terminal output.
19. Re-run affected tests and relevant regression coverage.

This approach helps identify defects early while preserving confidence in the wider application.

## 18. GitHub Actions execution

The Playwright and Cucumber framework is integrated with GitHub Actions.

The main QA workflow is defined in:

```text
.github/workflows/playwright.yml
```

The workflow runs on its configured branch pushes, pull requests targeting `main`, and manual workflow dispatch.

### 18.1 Workflow validation

The `workflow-validation` job runs Actionlint to validate GitHub Actions workflow files.

The native and Docker QA jobs depend on successful workflow validation.

### 18.2 Native Playwright and Cucumber execution

The native CI job performs:

1. Repository checkout.
2. Node.js 24 setup.
3. Python 3.13 setup.
4. Frontend dependency installation.
5. Playwright dependency installation.
6. TypeScript validation.
7. Backend dependency installation.
8. Django database migrations.
9. Dedicated CRM test-user creation.
10. Playwright browser installation with system dependencies.
11. Django backend startup.
12. Vite frontend startup.
13. Application availability checks.
14. Playwright test execution.
15. Cucumber BDD execution.
16. Report and diagnostic-artifact upload.

The Cucumber execution uses:

```text
CI=true
BASE_URL=http://127.0.0.1:5173
API_BASE_URL=http://127.0.0.1:8000/api
CUCUMBER_HEADLESS=true
```

The native BDD job executes:

```powershell
npm run test:bdd
```

### 18.3 Docker Playwright and Cucumber execution

The Docker CI job performs:

1. Repository checkout.
2. Creation of `.env.docker` from GitHub Actions secrets.
3. Docker Compose configuration validation.
4. Application image build and service startup.
5. Dedicated CRM test-user creation.
6. Playwright execution inside the QA container.
7. Cucumber execution inside the QA container.
8. Docker diagnostics collection if the job fails.
9. Report and test-results upload.
10. Docker environment cleanup.

The Docker Cucumber command is:

```powershell
docker compose --env-file .env.docker -f docker-compose.yml --profile test run --build --rm qa npm run test:bdd
```

The Docker environment uses the internal frontend and API addresses configured in Docker Compose.

### 18.4 Parallel CI execution

The native and Docker test jobs run independently after workflow validation.

This allows the same automation capabilities to be verified in two different execution environments:

| Execution path        | Playwright | Cucumber |
| --------------------- | ---------- | -------- |
| Native GitHub Actions | Yes        | Yes      |
| Docker GitHub Actions | Yes        | Yes      |

Both execution paths have been verified through successful GitHub Actions execution.

This provides evidence that the BDD implementation is not limited to local Windows execution.

### 18.5 CI environment variables and secrets

The workflow uses GitHub Actions secrets for sensitive values.

The native job requires:

- `CRM_USERNAME`
- `CRM_PASSWORD`

The Docker job additionally requires:

- `DOCKER_SECRET_KEY`
- `DOCKER_POSTGRES_PASSWORD`

These values must be configured in the repository's GitHub Actions secrets.

Do not place secret values directly in the workflow file or documentation.

### 18.6 CI execution behaviour

The Playwright configuration applies the following settings:

| Setting      | Local execution             | CI execution        |
| ------------ | --------------------------- | ------------------- |
| Workers      | Configurable; defaults to 1 | 1                   |
| Retries      | 0                           | 2                   |
| `forbidOnly` | Disabled                    | Enabled             |
| HTML report  | Enabled                     | Enabled             |
| Screenshot   | On failure                  | On failure          |
| Trace        | Retained on failure         | Retained on failure |
| Video        | Retained on failure         | Retained on failure |

The `CI` environment variable activates the CI-specific Playwright settings.

Cucumber uses its own configuration and receives `CUCUMBER_HEADLESS=true` in the CI environment.

### 18.7 CI reports and artefacts

The workflow uploads separate artefacts for native and Docker execution.

| Artefact                    | Contents                                                                   |
| --------------------------- | -------------------------------------------------------------------------- |
| `playwright-results`        | Native Playwright HTML report, test-results and available application logs |
| `docker-playwright-results` | Docker Playwright HTML report and test-results                             |

Both artefacts are configured for 30-day retention.

Cucumber currently provides terminal progress output and failure screenshot attachments. The existing Playwright HTML artefact should not be described as a dedicated Cucumber HTML report.

Docker service diagnostics are collected in the Docker job logs when that job fails.

To access the results:

1. Open the repository on GitHub.
2. Select **Actions**.
3. Open the relevant Playwright workflow run.
4. Select the native or Docker job artefact.
5. Download the required report and diagnostic files.

Further CI configuration details are documented in:

```text
qa-automation/docs/CI_CD.md
```

### 18.8 Separate application delivery workflows

In addition to the QA workflow, the repository contains separate workflows supporting:

- Production CI.
- Preview deployment.
- Production deployment.

These workflows support application delivery and should be treated separately from the native and Docker QA test jobs.

The wider delivery pipeline can be extended in future to include container image publishing, image versioning, Kubernetes deployment and post-deployment smoke testing.

## 19. Related documentation

The following documents provide additional information about the framework:

| Document                                                        | Purpose                                                                     |
| --------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `CI_CD.md`                                                      | Continuous integration, Docker and GitHub Actions configuration             |
| `TEST_COVERAGE.md`                                              | Test inventory, scenario coverage and browser-project distribution          |
| `TEST_REPORTS.md`                                               | Report generation, review and diagnostic artefacts                          |
| `TEST_EXECUTION.md`                                             | Local, Docker and CI execution instructions                                 |
| `FRAMEWORK_ARCHITECTURE.md`                                     | Automation framework structure and design                                   |
| `API_TESTING.md`                                                | API testing approach and coverage                                           |
| `INTEGRATION_3_ADVANCED_AUTOMATION_AND_PLATFORM_IMPROVEMENT.md` | Sprint objectives, implementation status and future automation improvements |

## 20. Execution summary

The Victora QA Automation Framework supports:

- Local Windows and PowerShell execution.
- React frontend and Django backend integration.
- Playwright automation using TypeScript.
- Authentication setup and reusable browser session state.
- Chromium, Firefox and WebKit testing.
- Focused feature-level and individual test-file execution.
- API and UI/API integration testing.
- BDD automation using Cucumber and Gherkin.
- Reusable TypeScript step definitions.
- Cucumber browser lifecycle hooks.
- Cucumber failure screenshot attachments.
- TypeScript validation.
- Interactive debugging.
- Playwright HTML reporting.
- Failure screenshots, traces and videos.
- Docker-based application and QA execution.
- Native and containerised Playwright execution.
- Native and containerised Cucumber execution.
- GitHub Actions validation of both QA execution paths.
- CI report and diagnostic-artifact retention.

### Verified execution evidence

The following results have been recorded:

| Test execution                      |                                Result |
| ----------------------------------- | ------------------------------------: |
| Full local Docker Playwright run    |                            241 passed |
| Playwright failures in that run     |                                     0 |
| Full Cucumber BDD suite             |                   19 scenarios passed |
| Cucumber steps                      |                            148 passed |
| Cucumber dry-run                    | 19 scenarios and 148 steps recognised |
| Docker Cucumber execution           |     19 scenarios and 148 steps passed |
| Native GitHub Actions test pipeline |                            Successful |
| Docker GitHub Actions test pipeline |                            Successful |

The Playwright and Cucumber results are separate execution results and should not be combined into a single test count.

This guide provides the operational instructions required to install, execute, debug and maintain the Victora QA Automation Framework across local, containerised and CI environments.

---

**Document:** Test Execution Guide
**Filename:** `TEST_EXECUTION.md`
**Project:** Victora Software Technology Ltd
**Repository:** `victora-website`
**Working branch:** `automation/playwright-framework`
**Framework:** Playwright with TypeScript and Cucumber.js
**Execution environments:** Windows / PowerShell, Docker Compose and GitHub Actions
