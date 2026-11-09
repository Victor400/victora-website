# Victora QA Automation — Test Execution Guide

**Project:** Victora Software Technology Ltd
**Repository:** `victora-website`
**Automation framework:** Playwright with TypeScript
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
- Executing Playwright tests.
- Running individual test suites and browser projects.
- Validating TypeScript.
- Debugging failures.
- Generating and reviewing test reports.
- Running the automation framework through Docker and GitHub Actions.

The instructions assume that the repository has been cloned locally and that the required development tools are installed.

## 2. Prerequisites

The following software is required for local execution:

| Software           | Purpose                          |
| ------------------ | -------------------------------- |
| Node.js            | Frontend and automation runtime  |
| npm                | JavaScript dependency management |
| Python             | Django backend runtime           |
| Git                | Source control                   |
| Playwright         | Browser automation               |
| Visual Studio Code | Development and test maintenance |
| PowerShell         | Windows command-line environment |

The GitHub Actions workflow currently uses Node.js 24 and Python 3.13. Using compatible versions locally helps maintain consistency with CI.

The project uses:

- React and Vite for the frontend.
- Django REST Framework for the backend.
- SQLite for the local development database.
- Playwright with TypeScript for test automation.
- Chromium, Firefox and WebKit for cross-browser testing.
- Docker Compose for containerised application and test execution.

For Docker-based execution, Docker Desktop with Docker Compose must also be installed and running.

## 3. Repository structure

The relevant project directories are:

```text
victora-website/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── qa-automation/
│   ├── api/
│   ├── fixtures/
│   ├── helpers/
│   ├── pages/
│   ├── tests/
│   ├── docs/
│   ├── playwright/
│   ├── playwright.config.ts
│   ├── tsconfig.json
│   └── package.json
│
├── src/
│
├── victora-backend/
│
├── docker-compose.yml
├── Dockerfile
├── package.json
├── package-lock.json
└── .venv/
```

The frontend, backend, container configuration and automation framework are maintained within the same repository.

The automation framework is independently managed through `qa-automation/package.json`.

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

Install the Playwright and TypeScript dependencies:

```powershell
npm ci
```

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
| `BASE_URL`           | Frontend base URL used by Playwright                       |
| `API_BASE_URL`       | Backend API base URL used by the API client                |
| `PLAYWRIGHT_WORKERS` | Optional local Playwright worker count                     |
| `CI`                 | Identifies CI execution and activates CI-specific settings |

The default local URLs are:

| Service        | Default URL                 |
| -------------- | --------------------------- |
| React frontend | `http://127.0.0.1:5173`     |
| Django backend | `http://127.0.0.1:8000`     |
| Backend API    | `http://127.0.0.1:8000/api` |

The Playwright configuration loads environment variables from `qa-automation/.env`.

The configuration defaults `BASE_URL` to the local Vite frontend URL. The API client independently defaults `API_BASE_URL` to the local Django API URL.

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
```

Replace the example credentials with the credentials for a dedicated local CRM test account.

Do not use personal or production credentials for automated testing.

### 5.3 Authentication requirements

The framework contains an authentication setup project.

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

## 11. TypeScript validation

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
- Shared automation utilities.

The GitHub Actions native Playwright job also runs this TypeScript validation before executing the tests.

## 12. Debugging failed tests

Playwright provides several debugging options.

### 12.1 Run with the Playwright Inspector

```powershell
npx playwright test --debug
```

This opens the Playwright debugging interface and allows test execution to be inspected interactively.

### 12.2 Debug a specific test file

```powershell
npx playwright test tests/3-crm-lead-management/lead-status/lead-status.spec.ts --debug
```

### 12.3 Run in headed mode

```powershell
npx playwright test --headed --workers=1
```

This opens the browser during execution so that interactions can be observed.

### 12.4 Run with detailed list output

```powershell
npx playwright test --reporter=list --workers=1
```

This displays a readable list of test execution results in the terminal.

### 12.5 Run a specific test by title

Use `-g` to filter tests by title:

```powershell
npx playwright test -g "lead status" --workers=1
```

The search text should match part of the relevant test title.

## 13. Test reports and diagnostic artefacts

The framework uses Playwright's list and HTML reporters.

### 13.1 HTML report

After test execution, the HTML report is generated in:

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

### 13.2 Test results

Playwright test output and diagnostic artefacts are stored in:

```text
test-results/
```

The framework is configured to retain the following evidence on failure:

- Screenshots.
- Execution traces.
- Videos.

These artefacts help investigate failed interactions, browser errors and unexpected application behaviour.

### 13.3 Trace inspection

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

### 13.4 Screenshots and videos

Screenshots and videos are configured to be retained on failure.

Review the relevant test folder under:

```text
test-results/
```

The exact files generated depend on the test result and the configured Playwright attachment behaviour.

## 14. Common troubleshooting

### 14.1 Frontend connection refused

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

### 14.2 Backend connection refused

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

### 14.3 Authentication failures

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

### 14.4 Browser binaries missing

Install the required Playwright browsers:

```powershell
npx playwright install
```

### 14.5 SQLite database contention

**Possible cause:** Multiple tests are attempting database operations simultaneously.

**Resolution:**

Run the suite with one worker:

```powershell
npx playwright test --workers=1
```

The framework defaults to one worker locally and also restricts CI execution to one worker.

### 14.6 Test discovery returns unexpected results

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

### 14.7 TypeScript validation fails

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

### 14.8 HTML report is unavailable

Confirm that a test execution has generated the report.

From `qa-automation`, run:

```powershell
npx playwright test --workers=1
```

Then open the report:

```powershell
npm run report
```

If the report directory is missing, review the terminal output for test execution or reporter errors.

## 15. Docker-based execution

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

Unlike the local Windows development environment, the Docker environment uses PostgreSQL and container service names for internal communication.

### 15.1 Prepare Docker environment variables

Create a root-level file named:

```text
.env.docker
```

The file must contain the variables required by `docker-compose.yml`:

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

### 15.2 Validate Docker Compose configuration

From the repository root:

```powershell
docker compose --env-file .env.docker -f docker-compose.yml --profile test config --quiet
```

This checks the resolved Compose configuration before starting the services.

### 15.3 Build and start the application services

```powershell
docker compose --env-file .env.docker -f docker-compose.yml --profile test up --build -d frontend
```

The frontend service depends on the backend, which depends on successful database migration and database health checks.

### 15.4 Create the dedicated CRM test account

The QA setup requires a valid CRM user in the Docker database.

Create the user through the Django application using the credentials configured in `.env.docker`.

For example, from the repository root:

```powershell
docker compose --env-file .env.docker -f docker-compose.yml exec -T backend python manage.py shell -c "import os; from django.contrib.auth.models import User; username=os.environ['CRM_USERNAME']; password=os.environ['CRM_PASSWORD']; user, created=User.objects.get_or_create(username=username, defaults={'email':'playwright-docker@example.test','is_staff':False,'is_superuser':False}); user.email='playwright-docker@example.test'; user.is_staff=False; user.is_superuser=False; user.set_password(password); user.save(); print('Dedicated Docker CRM test user is ready.')"
```

This creates or updates the dedicated non-staff test user using the environment variables supplied to the backend container.

### 15.5 Execute Playwright tests in Docker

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

### 15.6 Review Docker execution results

The Docker Compose configuration mounts the Playwright report and test-results directories back into the local `qa-automation` directory.

Review:

```text
qa-automation/playwright-report/
qa-automation/test-results/
```

To inspect service status:

```powershell
docker compose --env-file .env.docker -f docker-compose.yml ps -a
```

To inspect application logs:

```powershell
docker compose --env-file .env.docker -f docker-compose.yml logs --no-color
```

### 15.7 Stop Docker services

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

## 16. Recommended local execution workflow

A recommended development workflow is:

1. Navigate to the repository root.
2. Activate the Python virtual environment.
3. Confirm that frontend and automation dependencies are installed.
4. Configure the local QA environment variables.
5. Start the Django backend.
6. Start the React frontend.
7. Confirm that both services are accessible.
8. Run TypeScript validation.
9. Discover the available tests.
10. Execute the affected test file.
11. Run the relevant feature suite.
12. Run the complete Playwright suite.
13. Review the HTML report.
14. Investigate failures using screenshots, traces and videos.
15. Re-run affected tests and relevant regression coverage.

This approach helps identify defects early while preserving confidence in the wider application.

## 17. GitHub Actions execution

The Playwright framework is integrated with GitHub Actions.

The workflow is defined in:

```text
.github/workflows/playwright.yml
```

The workflow runs on configured branch pushes, pull requests targeting `main`, and manual workflow dispatch.

### 17.1 Workflow validation

The `workflow-validation` job runs Actionlint to validate GitHub Actions workflow files.

The native and Docker Playwright jobs depend on successful workflow validation.

### 17.2 Native Playwright execution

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
15. Report and diagnostic-artifact upload.

### 17.3 Docker Playwright execution

The Docker CI job performs:

1. Repository checkout.
2. Creation of `.env.docker` from GitHub Actions secrets.
3. Docker Compose configuration validation.
4. Application image build and service startup.
5. Dedicated CRM test-user creation.
6. Playwright execution inside the QA container.
7. Docker diagnostics collection if the job fails.
8. Report and test-results upload.
9. Docker environment cleanup.

The native and Docker test jobs run independently after workflow validation, allowing both execution environments to be checked in the same workflow run.

### 17.4 CI environment variables and secrets

The workflow uses GitHub Actions secrets for sensitive values.

The native job requires:

- `CRM_USERNAME`
- `CRM_PASSWORD`

The Docker job additionally requires:

- `DOCKER_SECRET_KEY`
- `DOCKER_POSTGRES_PASSWORD`

These values must be configured in the repository's GitHub Actions secrets.

Do not place secret values directly in the workflow file or documentation.

### 17.5 CI execution behaviour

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

### 17.6 CI reports and artefacts

The workflow uploads separate artefacts for native and Docker execution.

| Artefact                    | Contents                                                             |
| --------------------------- | -------------------------------------------------------------------- |
| `playwright-results`        | Native Playwright HTML report, test-results, Django log and Vite log |
| `docker-playwright-results` | Docker Playwright HTML report and test-results                       |

Both artefacts are configured for 30-day retention.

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

## 18. Related documentation

The following documents provide additional information about the framework:

| Document                    | Purpose                                                            |
| --------------------------- | ------------------------------------------------------------------ |
| `CI_CD.md`                  | Continuous integration, Docker and GitHub Actions configuration    |
| `TEST_COVERAGE.md`          | Test inventory, scenario coverage and browser-project distribution |
| `TEST_REPORTS.md`           | Report generation, review and diagnostic artefacts                 |
| `TEST_EXECUTION.md`         | Local, Docker and CI execution instructions                        |
| `FRAMEWORK_ARCHITECTURE.md` | Automation framework structure and design                          |
| `API_TESTING.md`            | API testing approach and coverage                                  |

## 19. Execution summary

The Victora QA Automation Framework supports:

- Local Windows and PowerShell execution.
- React frontend and Django backend integration.
- Playwright automation using TypeScript.
- Authentication setup and reusable browser session state.
- Chromium, Firefox and WebKit testing.
- Focused feature-level and individual test-file execution.
- API and UI/API integration testing.
- TypeScript validation.
- Interactive debugging.
- HTML reporting.
- Failure screenshots, traces and videos.
- Docker-based application and QA execution.
- Native and containerised GitHub Actions test jobs.
- CI report and diagnostic-artifact retention.

This guide provides the operational instructions required to install, execute, debug and maintain the Victora QA Automation Framework across local, containerised and CI environments.

---

**Document:** Test Execution Guide
**Project:** Victora Software Technology Ltd
**Repository:** `victora-website`
**Framework:** Playwright with TypeScript
**Execution environments:** Windows / PowerShell, Docker Compose and GitHub Actions
