# Victora QA Automation — CI/CD Documentation

**Project:** Victora Software Technology Ltd  
**Repository:** `victora-website`  
**CI/CD platform:** GitHub Actions  
**Automation framework:** Playwright with TypeScript

---

## 1. Introduction

This document describes the Continuous Integration and Continuous Deployment (CI/CD) workflows used by the Victora website and QA automation project.

GitHub Actions automates code validation, browser-based testing, build verification and deployment.

The workflows help identify defects early, maintain software quality and reduce the need for repetitive manual checks.

## 2. GitHub Actions Workflows

The repository contains four main GitHub Actions workflows:

| Workflow file                          | Purpose                                       |
| -------------------------------------- | --------------------------------------------- |
| `.github/workflows/playwright.yml`     | Executes the Playwright automation suite      |
| `.github/workflows/ci.yml`             | Runs production code quality and build checks |
| `.github/workflows/deploy-preview.yml` | Builds and deploys pull request previews      |
| `.github/workflows/deploy.yml`         | Builds and deploys the production application |

Each workflow has a separate responsibility.

## 3. Playwright Automation Workflow

File:

`.github/workflows/playwright.yml`

### 3.1 Triggers

The Playwright workflow runs on:

- Pushes to `main`.
- Pushes to `automation/playwright-framework`.
- Pull requests targeting `main`.
- Manual execution through `workflow_dispatch`.

This ensures automated browser testing is performed during relevant development and integration activities.

### 3.2 Execution Environment

The workflow runs on:

- GitHub-hosted Ubuntu latest runner.
- Node.js 24.
- Python 3.13.
- Playwright with TypeScript.
- Django backend.
- Vite frontend.

The job has a maximum execution time of 60 minutes.

### 3.3 Dependency Installation

The workflow:

1. Checks out the repository.
2. Configures Node.js and Python.
3. Installs root project dependencies using `npm ci`.
4. Installs QA automation dependencies using `npm ci`.
5. Installs backend Python requirements.
6. Installs the required Playwright browsers and system dependencies.

Dependency installation uses lockfiles and the backend requirements file to provide a reproducible environment.

### 3.4 TypeScript Validation

Before executing the browser tests, the workflow runs:

```bash
npx tsc --noEmit
```

This checks TypeScript files for compilation errors without generating JavaScript output.

### 3.5 Backend Preparation

The workflow prepares the Django backend by:

- Applying database migrations.
- Configuring CI-specific environment settings.
- Creating a dedicated CRM test user.
- Reading CRM credentials from GitHub Actions secrets.

The workflow fails if the required CRM credentials are missing.

### 3.6 Application Startup

Both application services are started before browser testing.

| Service        | Address                                               |
| -------------- | ----------------------------------------------------- |
| Django backend | `http://127.0.0.1:8000`                               |
| Vite frontend  | `http://127.0.0.1` on the configured development port |

The workflow waits for both services to become available before starting the Playwright suite.

### 3.7 Playwright Execution

The workflow runs the complete Playwright test suite with CI configuration enabled.

The Playwright configuration applies:

- One worker in CI.
- Two retries for failed tests.
- Chromium, Firefox and WebKit projects.
- Authentication setup before dependent browser projects.
- Screenshots on failure.
- Trace and video retention on failure.

## 4. Production CI Workflow

File:

`.github/workflows/ci.yml`

This workflow focuses on production code quality and build verification.

### Execution steps

1. Checks out the repository.
2. Sets up Node.js 24.
3. Installs dependencies using `npm ci`.
4. Runs the CI lint command.
5. Checks formatting.
6. Builds the production application.

The commands include:

```bash
npm run lint:ci
npm run format
npm run build
```

This workflow does not execute the Playwright browser suite. Browser automation is handled by the dedicated Playwright workflow.

## 5. Pull Request Preview Deployment

File:

`.github/workflows/deploy-preview.yml`

This workflow runs for pull requests.

Its purpose is to build the application and deploy a preview using Netlify.

The workflow:

- Checks out the repository.
- Sets up Node.js.
- Installs dependencies.
- Builds the application.
- Deploys the preview to Netlify.
- Uses GitHub and Netlify credentials supplied through repository secrets.

This allows changes to be reviewed in a deployed preview before they are merged.

## 6. Production Deployment

File:

`.github/workflows/deploy.yml`

This workflow handles production deployment.

It runs when changes are pushed to the `main` branch.

The workflow:

1. Checks out the repository.
2. Sets up Node.js.
3. Installs project dependencies.
4. Builds the production application.
5. Deploys the build to Netlify.

Deployment credentials are supplied through GitHub Actions secrets.

## 7. Secrets and Environment Variables

Sensitive configuration is managed through environment variables and GitHub Actions secrets.

The Playwright workflow uses:

- `CRM_USERNAME`
- `CRM_PASSWORD`

The deployment workflows use the required Netlify credentials and GitHub token.

The application and automation framework may also use environment-specific configuration such as `API_BASE_URL`.

Security practices:

- Never commit credentials to Git.
- Never include passwords or tokens in test reports.
- Store CI credentials in GitHub repository or environment secrets.
- Use dedicated test accounts rather than personal accounts.
- Keep local `.env` files out of source control.

## 8. Test Reports and Artifacts

The Playwright workflow uploads test outputs as GitHub Actions artifacts.

The uploaded materials include:

- `playwright-report`
- `test-results`
- Backend logs.
- Frontend logs.

Artifacts are retained for 30 days.

These outputs help investigate failed tests and provide evidence of automated test execution.

## 9. Workflow Concurrency

The Playwright workflow uses concurrency controls based on the workflow and Git reference.

When a newer run is triggered for the same concurrency group, an earlier in-progress run can be cancelled.

This helps avoid unnecessary overlapping executions.

The workflow also uses read-only repository contents permissions where configured.

## 10. CI/CD Workflow Summary

| Workflow               | Trigger                         | Main responsibility                      |
| ---------------------- | ------------------------------- | ---------------------------------------- |
| Playwright Tests       | Push, pull request, manual      | Browser automation                       |
| Production CI Pipeline | Push and pull request to `main` | Linting, formatting and production build |
| Deploy Preview         | Pull request                    | Preview deployment                       |
| Production Deploy      | Push to `main`                  | Production deployment                    |

## 11. Quality Assurance Benefits

The CI/CD setup provides:

- Automated browser regression testing.
- Cross-browser verification.
- Early detection of TypeScript errors.
- Backend and frontend integration verification.
- Production build validation.
- Pull request preview environments.
- Automated production deployment.
- Test failure evidence through reports and logs.

Separating browser testing, production validation and deployment makes the pipeline easier to maintain and troubleshoot.

## 12. Conclusion

The Victora CI/CD setup combines GitHub Actions, Playwright, TypeScript, Django, Vite and Netlify.

The dedicated Playwright workflow provides automated browser coverage, while the production CI workflow validates code quality and build readiness.

Separate preview and production deployment workflows support controlled application delivery.

Together, these workflows provide an automated foundation for software quality assurance and continuous delivery.
