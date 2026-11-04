# Victora QA Automation — Test Execution Guide

**Project:** Victora Software Technology Ltd  
**Repository:** `victora-website`  
**Automation framework:** Playwright with TypeScript  
**Operating environment:** Windows / PowerShell

---

## 1. Introduction

This document explains how to install, configure and execute the Victora QA Automation Framework.

It covers:

- Environment preparation.
- Dependency installation.
- Environment variables.
- Starting the frontend and backend.
- Running Playwright tests.
- Running specific test suites.
- Cross-browser execution.
- Debugging and troubleshooting.
- Generating and viewing test reports.

The instructions assume that the repository has been cloned locally and that the required development tools are installed.

## 2. Prerequisites

The following software is required:

| Software           | Purpose                          |
| ------------------ | -------------------------------- |
| Node.js            | Frontend and automation runtime  |
| npm                | Dependency management            |
| Python             | Django backend runtime           |
| Git                | Source control                   |
| Playwright         | Browser automation               |
| Visual Studio Code | Development and test maintenance |

The project uses:

- React and Vite for the frontend.
- Django REST Framework for the backend.
- Playwright with TypeScript for automation.
- SQLite for the local development database.

## 3. Repository structure

The relevant project directories are:

```text
victora-website/
│
├── qa-automation/
│   ├── api/
│   ├── fixtures/
│   ├── helpers/
│   ├── pages/
│   ├── tests/
│   ├── docs/
│   ├── playwright.config.ts
│   └── package.json
│
├── src/
│
├── victora-backend/
│
├── package.json
│
└── .venv/
```

The frontend, backend and automation framework are maintained within the same repository.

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

The terminal should display the virtual environment name, for example:

```text
(.venv) PS C:\Users\olu-a\victora-website>
```

### 4.3 Install frontend dependencies

From the repository root:

```powershell
npm ci
```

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

Install dependencies:

```powershell
npm ci
```

### 4.6 Install Playwright browsers

Install the required browser binaries:

```powershell
npx playwright install
```

This installs the browsers used by the automation projects:

- Chromium.
- Firefox.
- WebKit.

## 5. Environment configuration

The automation framework uses environment variables for authentication and API configuration.

The important variables are:

| Variable             | Purpose                             |
| -------------------- | ----------------------------------- |
| `CRM_USERNAME`       | CRM test account username           |
| `CRM_PASSWORD`       | CRM test account password           |
| `API_BASE_URL`       | Backend API base URL                |
| `PLAYWRIGHT_WORKERS` | Optional local worker configuration |
| `CI`                 | Identifies CI execution             |

The default API base URL is:

```text
http://127.0.0.1:8000/api
```

The automation configuration loads environment variables from the QA automation `.env` file.

Create or update the local environment file:

`qa-automation/.env`

Example configuration:

```dotenv
CRM_USERNAME=your_test_username
CRM_PASSWORD=your_test_password
API_BASE_URL=http://127.0.0.1:8000/api
PLAYWRIGHT_WORKERS=1
```

Replace the example credentials with the dedicated local CRM test account credentials.

**Security requirements:**

- Never commit `.env` files.
- Never include real credentials in documentation.
- Never share authentication tokens or passwords in test reports.
- Use dedicated test accounts rather than personal accounts.
- Keep generated browser authentication state out of version control.

## 6. Starting the application

The frontend and backend must be running before executing browser tests.

Start each service in a separate PowerShell terminal.

### 6.1 Start the Django backend

Open a new PowerShell terminal.

Navigate to the repository root:

```powershell
cd C:\Users\olu-a\victora-website
```

Activate the virtual environment:

```powershell
.\.venv\Scripts\Activate.ps1
```

Navigate to the backend:

```powershell
cd .\victora-backend
```

Apply migrations if required:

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

### 6.3 Verify both services

Check that:

- The Django backend starts without errors.
- The React frontend starts without errors.
- The CRM login page loads.
- The API is reachable.
- The local CRM test account can authenticate.

## 7. Running Playwright tests

Open a third PowerShell terminal.

Navigate to the automation directory:

```powershell
cd C:\Users\olu-a\victora-website\qa-automation
```

Activate the virtual environment if it is not already active:

```powershell
cd C:\Users\olu-a\victora-website
.\.venv\Scripts\Activate.ps1
cd .\qa-automation
```

Alternatively, activate it from the repository root before navigating into `qa-automation`.

### 7.1 Discover available tests

To list the tests without executing them:

```powershell
npx playwright test --list
```

This is useful for checking test discovery and confirming that the expected browser projects are configured.

### 7.2 Run the complete test suite

Execute all configured browser tests:

```powershell
npx playwright test --workers=1
```

The suite includes:

- Authentication.
- Protected CRM functionality.
- Technology Review integration.
- CRM lead management.
- API coverage.
- Regression tests.
- Homepage smoke tests.

The single-worker configuration helps reduce database contention in the local SQLite environment.

## 8. Running specific browser projects

The framework supports Chromium, Firefox and WebKit.

### Chromium

```powershell
npx playwright test --project=chromium --workers=1
```

### Firefox

```powershell
npx playwright test --project=firefox --workers=1
```

### WebKit

```powershell
npx playwright test --project=webkit --workers=1
```

These commands are useful when investigating browser-specific failures or validating an individual browser before running the complete suite.

## 9. Running individual test areas

The framework provides npm scripts for commonly used test groups.

| Script                     | Purpose                                |
| -------------------------- | -------------------------------------- |
| `npm test`                 | Run the Playwright suite               |
| `npm run test:all`         | Run the complete suite with one worker |
| `npm run test:chromium`    | Run Chromium tests                     |
| `npm run test:firefox`     | Run Firefox tests                      |
| `npm run test:webkit`      | Run WebKit tests                       |
| `npm run test:setup`       | Run authentication setup               |
| `npm run test:auth`        | Run authentication tests               |
| `npm run test:integration` | Run UI/API integration tests           |
| `npm run test:leads`       | Run CRM lead-management tests          |
| `npm run test:api`         | Run API tests                          |
| `npm run test:regression`  | Run regression tests                   |
| `npm run test:critical`    | Run the critical-path test             |
| `npm run test:list`        | List discovered tests                  |
| `npm run report`           | Open the HTML report                   |

### Examples

Run API tests:

```powershell
npm run test:api
```

Run lead-management tests:

```powershell
npm run test:leads
```

Run authentication tests:

```powershell
npm run test:auth
```

Run regression tests:

```powershell
npm run test:regression
```

Run the critical CRM workflow:

```powershell
npm run test:critical
```

## 10. Running individual test files

A specific test file can be executed directly.

For example:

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

This approach is useful during development because it allows a focused test run before executing the full regression suite.

## 11. TypeScript validation

The automation framework uses TypeScript.

To check for TypeScript errors:

```powershell
npx tsc --noEmit
```

This checks the project without generating JavaScript output.

Run this validation after making changes to:

- Fixtures.
- API clients.
- Page objects.
- Authentication helpers.
- Test data.
- Test specifications.

## 12. Debugging failed tests

Playwright provides several debugging options.

### 12.1 Run with the Playwright Inspector

```powershell
npx playwright test --debug
```

This opens the Playwright debugging interface.

### 12.2 Run a specific test with debugging

```powershell
npx playwright test tests/3-crm-lead-management/lead-status/lead-status.spec.ts --debug
```

### 12.3 Run in headed mode

```powershell
npx playwright test --headed --workers=1
```

This opens the browser during execution so that interactions can be observed.

### 12.4 Run with detailed output

```powershell
npx playwright test --reporter=list --workers=1
```

This provides a readable list of test execution results.

## 13. Test reports and diagnostic artefacts

The framework uses Playwright's list and HTML reporters.

### 13.1 HTML report

After execution, the report is generated in:

```text
playwright-report/
```

Open it using:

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

### 13.2 Test results

Test output and diagnostic artefacts are stored in:

```text
test-results/
```

Depending on the failure and reporter configuration, diagnostic evidence can include:

- Screenshots.
- Execution traces.
- Videos.

### 13.3 Trace inspection

Playwright traces can be inspected using:

```powershell
npx playwright show-trace .\test-results\path-to-trace.zip
```

Replace the example path with the actual trace file generated by the failed test.

## 14. Common troubleshooting

### 14.1 Frontend connection refused

**Possible cause:** The Vite development server is not running.

**Resolution:**

```powershell
npm run dev
```

Confirm that the frontend is available at:

`http://127.0.0.1:5173`

### 14.2 Backend connection refused

**Possible cause:** Django is not running or is using a different port.

**Resolution:**

```powershell
python manage.py runserver 127.0.0.1:8000
```

Confirm that the backend is available at:

`http://127.0.0.1:8000`

### 14.3 Authentication failures

**Possible causes:**

- Missing CRM credentials.
- Incorrect username or password.
- CRM test user does not exist.
- Authentication endpoint failure.
- Stale browser authentication state.

**Resolution:**

1. Check the local `.env` configuration.
2. Verify that the dedicated CRM test account exists.
3. Confirm that the backend is running.
4. Run the authentication setup project.
5. Investigate the authentication response without exposing credentials.

### 14.4 Browser binaries missing

Install the Playwright browsers:

```powershell
npx playwright install
```

### 14.5 SQLite database contention

**Possible cause:** Multiple tests are attempting database operations simultaneously.

**Resolution:**

Run tests using one worker:

```powershell
npx playwright test --workers=1
```

### 14.6 Test discovery returns unexpected results

Check the configuration and discovered test list:

```powershell
npx playwright test --list
```

Review:

- `playwright.config.ts`
- Test file naming.
- Project configuration.
- Setup dependencies.

## 15. Recommended execution workflow

A recommended development workflow is:

1. Start the backend.
2. Start the frontend.
3. Confirm that the application is accessible.
4. Run TypeScript validation.
5. Run the affected test file.
6. Run the relevant feature suite.
7. Run the complete Playwright suite.
8. Review the HTML report.
9. Investigate and resolve failures.
10. Re-run affected tests and relevant regression coverage.

This workflow helps identify problems early while preserving confidence in the wider application.

## 16. CI execution

The Playwright suite also runs through GitHub Actions.

The workflow is defined in:

`.github/workflows/playwright.yml`

CI performs dependency installation, TypeScript validation, backend setup, test-user creation, browser installation, service startup and Playwright execution.

The CI environment uses:

- GitHub Actions secrets for CRM credentials.
- A dedicated CRM test account.
- One test worker.
- CI-specific retry settings.
- Uploaded reports and diagnostic artefacts.

Further details are documented in:

`CI_CD.md`

## 17. Execution summary

The Victora QA Automation Framework supports:

- Complete Playwright suite execution.
- Three-browser testing.
- Focused feature-level execution.
- Individual test-file execution.
- API and UI/API integration testing.
- TypeScript validation.
- Interactive debugging.
- HTML test reporting.
- Failure screenshots, traces and videos.
- GitHub Actions execution.

This guide provides the operational steps required to run and maintain the automation framework locally and through CI.

---

**Document:** Test Execution Guide  
**Project:** Victora Software Technology Ltd  
**Framework:** Playwright with TypeScript
