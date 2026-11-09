# Victora QA Automation — CI/CD Documentation

- **Project:** Victora Software Technology Ltd
- **Repository:** `victora-website`
- **CI/CD platform:** GitHub Actions
- **Automation framework:** Playwright with TypeScript

---

## 1. Introduction

This document describes the Continuous Integration and Continuous Deployment (CI/CD) workflows used by the Victora website and QA automation project.

GitHub Actions automates code validation, browser-based testing, build verification and deployment.

The project includes both a native Playwright execution environment and a Docker Compose environment that containerises the frontend, backend, database and Playwright test runner.

The native and Docker-based test environments provide complementary ways to validate the application:

- Native execution supports browser automation directly on the GitHub-hosted runner.
- Docker execution validates the application and browser automation within containerised services.
- Workflow validation checks the GitHub Actions configuration before either test execution job starts.

These workflows help identify defects early, maintain software quality, improve test reproducibility and reduce repetitive manual checks.

## 2. GitHub Actions Workflows

The repository contains four main GitHub Actions workflows:

| Workflow file                          | Purpose                                                                                         |
| -------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `.github/workflows/playwright.yml`     | Validates the workflow configuration and executes native and Docker-based Playwright automation |
| `.github/workflows/ci.yml`             | Runs production code quality and build checks                                                   |
| `.github/workflows/deploy-preview.yml` | Builds and deploys pull request previews                                                        |
| `.github/workflows/deploy.yml`         | Builds and deploys the production application                                                   |

Each workflow has a separate responsibility.

The Playwright workflow provides the automated browser testing pipeline, while the other workflows support production code validation and application delivery.

## 3. Playwright Automation Workflow

**File:** `.github/workflows/playwright.yml`

The Playwright workflow provides automated browser testing through two execution environments:

1. Native GitHub Actions execution.
2. Docker-based GitHub Actions execution.

A workflow-validation job runs before either test job.

### 3.1 Triggers

The Playwright workflow runs on:

- Pushes to `main`.
- Pushes to `automation/playwright-framework`.
- Pull requests targeting `main`.
- Manual execution through `workflow_dispatch`.

This ensures automated browser testing is performed during relevant development and integration activities.

### 3.2 Execution Environment

The native workflow runs on:

- GitHub-hosted Ubuntu latest runner.
- Node.js 24.
- Python 3.13.
- Playwright with TypeScript.
- Django backend.
- Vite frontend.

The job has a maximum execution time of 60 minutes.

The Docker execution job uses Docker Compose to build and run the application services and Playwright test runner in containers.

### 3.3 Dependency Installation

The native workflow:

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

The native workflow prepares the Django backend by:

- Applying database migrations.
- Configuring CI-specific environment settings.
- Creating a dedicated CRM test user.
- Reading CRM credentials from GitHub Actions secrets.

The workflow fails if the required CRM credentials are missing.

### 3.6 Application Startup

Both application services are started before native browser testing.

| Service        | Address                                               |
| -------------- | ----------------------------------------------------- |
| Django backend | `http://127.0.0.1:8000`                               |
| Vite frontend  | `http://127.0.0.1` on the configured development port |

The workflow waits for both services to become available before starting the Playwright suite.

### 3.7 Native Playwright Execution

The native workflow runs the complete Playwright test suite with CI configuration enabled.

The Playwright configuration applies:

- One worker in CI.
- Two retries for failed tests.
- Chromium, Firefox and WebKit projects.
- Authentication setup before dependent browser projects.
- Screenshots on failure.
- Trace and video retention on failure.

### 3.8 Workflow Validation

The Playwright workflow includes a dedicated workflow-validation job.

This job uses **Actionlint v1.7.12** to validate GitHub Actions workflow configuration before test execution.

The validation process:

1. Downloads the pinned Actionlint v1.7.12 release.
2. Validates the workflow files.
3. Stops the downstream test jobs if validation fails.

Both the native Playwright job and Docker Playwright job depend on successful workflow validation.

This establishes the following execution sequence:

1. Workflow validation.
2. Native Playwright testing and Docker Playwright testing run in parallel after validation succeeds.

This helps detect workflow configuration errors before the more resource-intensive testing jobs begin.

### 3.9 Docker Playwright CI Execution

The Docker Playwright job executes the application and automated browser tests through Docker Compose.

The job performs the following operations:

1. Checks out the repository.
2. Prepares the required Docker environment configuration.
3. Creates `.env.docker` using GitHub Actions secrets.
4. Validates the Docker Compose configuration.
5. Builds and starts the required application services.
6. Creates the dedicated CRM test user.
7. Executes the Playwright QA service.
8. Collects service diagnostics if execution fails.
9. Uploads Docker Playwright reports and test results.
10. Stops and removes the Docker containers.
11. Removes the temporary `.env.docker` configuration.

The Docker job uses the dedicated Docker environment rather than relying on locally running development servers.

This validates the application and browser automation within the containerised environment.

## 4. Production CI Workflow

**File:** `.github/workflows/ci.yml`

This workflow focuses on production code quality and build verification.

### 4.1 Execution Steps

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

**File:** `.github/workflows/deploy-preview.yml`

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

**File:** `.github/workflows/deploy.yml`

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

### 7.1 Native Playwright Secrets

The native Playwright workflow uses:

- `CRM_USERNAME`
- `CRM_PASSWORD`

### 7.2 Docker Playwright Secrets

The Docker Playwright workflow additionally uses:

- `DOCKER_SECRET_KEY`
- `DOCKER_POSTGRES_PASSWORD`

The Docker workflow also uses the CRM credentials required to create and authenticate the dedicated test user.

### 7.3 Deployment Configuration

The deployment workflows use the required Netlify credentials and GitHub token.

The application and automation framework may also use environment-specific configuration such as `API_BASE_URL`.

### 7.4 Security Practices

- Never commit credentials to Git.
- Never include passwords or tokens in test reports.
- Store CI credentials in GitHub repository or environment secrets.
- Use dedicated test accounts rather than personal accounts.
- Keep local `.env` files out of source control.
- Use `.env.example` and `.env.docker.example` to document required configuration without exposing actual secrets.
- Generate temporary CI environment files from GitHub Actions secrets rather than storing credentials in the repository.
- Remove temporary Docker environment configuration during workflow cleanup.

## 8. Test Reports and Artifacts

The Playwright workflow uploads test outputs as GitHub Actions artifacts.

Native and Docker executions upload separate artifacts so that their results can be reviewed independently.

### 8.1 Native Playwright Artifact

**Artifact name:** `playwright-results`

The native job uploads:

- `playwright-report/`
- `test-results/`
- Django backend logs.
- Vite frontend logs.

These outputs support investigation of failed tests and provide evidence of native browser test execution.

### 8.2 Docker Playwright Artifact

**Artifact name:** `docker-playwright-results`

The Docker job uploads:

- `qa-automation/playwright-report/`
- `qa-automation/test-results/`

These outputs provide evidence of browser automation executed against the containerised application.

### 8.3 Artifact Retention and Diagnostics

The test artifacts are retained for 30 days.

The Docker workflow also collects application service diagnostics when execution fails. These diagnostics are printed in the GitHub Actions job logs to support troubleshooting.

Keeping native and Docker artifacts separate makes it easier to identify which execution environment produced a test result.

## 9. Workflow Concurrency

The Playwright workflow uses concurrency controls based on the workflow and Git reference.

When a newer run is triggered for the same concurrency group, an earlier in-progress run can be cancelled.

This helps avoid unnecessary overlapping executions.

The workflow also uses read-only repository contents permissions where configured.

## 10. Docker Containerisation and Integration Testing

The project includes a Docker Compose environment for running the Victora application and Playwright automation framework in containers.

This provides a consistent environment for validating the integration between the frontend, backend, database and automated test runner.

### 10.1 Container Architecture

The Docker Compose environment contains the following services:

| Service    | Technology            | Responsibility                                        |
| ---------- | --------------------- | ----------------------------------------------------- |
| `db`       | PostgreSQL 16         | Persistent application database                       |
| `migrate`  | Django                | Applies database migrations and collects static files |
| `backend`  | Django REST Framework | Provides application APIs                             |
| `frontend` | Nginx                 | Serves the production-built React application         |
| `qa`       | Playwright 1.63.0     | Executes automated browser and API tests              |

The frontend is built using Node.js 24 on Debian Bookworm Slim and served using Nginx Alpine.

The QA service uses the official Microsoft Playwright Noble image.

### 10.2 Container Build Strategy

The frontend Dockerfile uses a multi-stage build:

1. The build stage uses `node:24-bookworm-slim`.
2. Project dependencies are installed using `npm ci`.
3. The React application is compiled using `npm run build`.
4. The resulting production files are copied into an Nginx Alpine image.
5. Nginx serves the compiled frontend application.

The QA Dockerfile uses:

```dockerfile
FROM mcr.microsoft.com/playwright:v1.63.0-noble

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

CMD ["npx", "playwright", "test"]
```

This provides a dedicated browser automation environment with the Playwright browser dependencies available in the container.

### 10.3 Environment Configuration

Docker configuration uses a dedicated environment file.

The repository includes `.env.docker.example` as a template.

Create a local environment file from the template:

```bash
cp .env.docker.example .env.docker
```

Configure the required values, including:

- Django secret key.
- PostgreSQL database credentials.
- CRM test-user credentials.
- Debug configuration.

The actual `.env.docker` file must remain private and must not be committed to Git.

### 10.4 Starting the Application

From the repository root, build and start the application:

```bash
docker compose --env-file .env.docker up --build -d
```

Docker Compose starts the database, performs migrations, collects static files and starts the application services in dependency order.

Check service status:

```bash
docker compose --env-file .env.docker ps
```

The database, backend and frontend health checks help confirm service readiness.

### 10.5 Running Playwright in Docker

The QA service is available through the Compose `test` profile.

Run the complete Playwright suite:

```bash
docker compose --env-file .env.docker --profile test run --rm qa
```

The QA container uses:

- `CI=true`
- `BASE_URL=http://frontend`
- `API_BASE_URL=http://frontend/api`

This allows the tests to exercise the application through the Docker network rather than relying on locally running development servers.

### 10.6 Local Docker Test Execution Results

**Local Docker verification — 9 November 2026**

| Metric                | Result                     |
| --------------------- | -------------------------- |
| Test framework        | Playwright with TypeScript |
| Execution environment | Docker Compose             |
| Workers               | 1                          |
| Tests passed          | 241                        |
| Tests failed          | 0                          |
| Execution duration    | Approximately 11.9 minutes |

The complete suite passed successfully in the local containerised environment.

This result confirms that the Playwright suite can execute successfully against the Docker-based application environment.

The local result is recorded separately from the GitHub Actions Docker CI result.

### 10.7 Configuration Validation and Shutdown

Validate the Compose configuration:

```bash
docker compose --env-file .env.docker config --quiet
```

Stop the application services:

```bash
docker compose --env-file .env.docker down
```

The standard shutdown command preserves named volumes, including the PostgreSQL data volume.

Use `docker compose down -v` only when intentionally removing persistent data.

### 10.8 Benefits of Containerisation

The Docker implementation provides:

- Consistent application and test environments.
- Isolated frontend, backend and database services.
- Reproducible application builds.
- Automated database migration and static-file preparation.
- Browser and API testing against the containerised application.
- Automated Docker-based test execution through GitHub Actions.
- Integration between native and containerised browser testing.
- Automated container cleanup after CI execution.
- A foundation for future Kubernetes, deployment automation and orchestration work.

## 11. CI/CD Workflow Summary

| Workflow               | Trigger                         | Main responsibility                                                          |
| ---------------------- | ------------------------------- | ---------------------------------------------------------------------------- |
| Playwright Tests       | Push, pull request, manual      | Workflow validation, native browser automation and Docker browser automation |
| Production CI Pipeline | Push and pull request to `main` | Linting, formatting and production build                                     |
| Deploy Preview         | Pull request                    | Preview deployment                                                           |
| Production Deploy      | Push to `main`                  | Production deployment                                                        |

### 11.1 Playwright Workflow Execution Sequence

The Playwright workflow follows this execution sequence:

1. GitHub Actions starts the workflow.
2. Actionlint validates the workflow configuration.
3. If validation succeeds, the native and Docker test jobs start in parallel.
4. The native job prepares the Django and Vite services and runs Playwright.
5. The Docker job prepares the Docker environment, builds and starts the application containers, and runs Playwright in the QA container.
6. Each job uploads its test reports and results.
7. The Docker job performs container and temporary environment-file cleanup.

If workflow validation fails, the dependent test jobs do not proceed.

### 11.2 Current Verification Status

The following table records the verification completed for the project.

| Capability                                 | Verification status  |
| ------------------------------------------ | -------------------- |
| Actionlint workflow validation             | Passed — v1.7.12     |
| Native Playwright GitHub Actions execution | Passed — 241 tests   |
| Docker Playwright GitHub Actions execution | Passed               |
| Native Playwright report upload            | Verified             |
| Docker Playwright report upload            | Verified             |
| Docker Compose configuration in CI         | Validated            |
| Docker application build and startup in CI | Successful           |
| Docker CI cleanup                          | Successful           |
| Local Docker Playwright execution          | 241 passed, 0 failed |
| Production CI workflow                     | Configured           |
| Preview deployment workflow                | Configured           |
| Production deployment workflow             | Configured           |

The native GitHub Actions run confirmed that all 241 Playwright tests passed.

The Docker GitHub Actions run also completed successfully, including its test execution and cleanup steps.

The local Docker verification independently recorded 241 passed tests and zero failures in approximately 11.9 minutes.

These results demonstrate successful testing through both native and containerised execution environments.

## 12. Quality Assurance Benefits

The CI/CD and containerisation setup provides:

- Automated browser regression testing.
- Cross-browser verification.
- Early detection of TypeScript errors.
- Backend and frontend integration verification.
- Production build validation.
- GitHub Actions workflow configuration validation.
- Native and Docker-based test execution.
- Pull request preview environments.
- Automated production deployment.
- Reproducible Docker-based application and test environments.
- Separate test reports for native and Docker execution.
- Test failure evidence through reports and logs.
- Automated Docker environment cleanup.

Together, these capabilities improve test reliability, support earlier defect detection and provide repeatable evidence of application quality.

## 13. Conclusion

The Victora QA Automation project combines GitHub Actions, Playwright, TypeScript, Django REST Framework, React, Vite, Netlify and Docker.

The dedicated Playwright workflow now supports workflow validation, native browser testing and Docker-based browser testing.

Actionlint validates the workflow configuration before the two test execution jobs run in parallel. The native and Docker jobs provide separate execution environments and upload their test results as independent artifacts.

Successful GitHub Actions execution has verified both the native and containerised testing pipelines. The local Docker test run also recorded 241 passed tests and zero failures.

Separate production CI, preview deployment and production deployment workflows support code quality and application delivery.

The project now has a working foundation for repeatable automated testing across native and containerised environments, with future opportunities to extend the delivery pipeline through Kubernetes, deployment automation and orchestration.
