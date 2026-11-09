# Victora QA Automation — CI/CD Documentation

**Project:** Victora Software Technology Ltd
**Repository:** `victora-website`
**CI/CD platform:** GitHub Actions
**Automation framework:** Playwright with TypeScript
**Containerisation:** Docker and Docker Compose

---

## 1. Introduction

This document describes the Continuous Integration and Continuous Deployment (CI/CD) workflows used by the Victora website and QA automation project.

GitHub Actions automates code validation, browser-based testing, build verification and deployment.

The project also includes a Docker Compose environment that containerises the frontend, backend, database and Playwright test runner. This provides a consistent environment for local application integration and automated testing.

These workflows help identify defects early, maintain software quality, improve test reproducibility and reduce repetitive manual checks.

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

**File:** `.github/workflows/playwright.yml`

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

The Playwright workflow uses:

- `CRM_USERNAME`
- `CRM_PASSWORD`

The deployment workflows use the required Netlify credentials and GitHub token.

The application and automation framework may also use environment-specific configuration such as `API_BASE_URL`.

### 7.1 Security Practices

- Never commit credentials to Git.
- Never include passwords or tokens in test reports.
- Store CI credentials in GitHub repository or environment secrets.
- Use dedicated test accounts rather than personal accounts.
- Keep local `.env` files out of source control.
- Use `.env.example` and `.env.docker.example` to document required configuration without exposing actual secrets.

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

## 10. Docker Containerisation and Integration Testing

The project includes a Docker Compose environment for running the Victora application and Playwright automation framework in containers.

This provides a consistent local environment for validating the integration between the frontend, backend and database.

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

### 10.6 Test Execution Results

**Local Docker verification — 9 November 2026**

| Metric                | Result                     |
| --------------------- | -------------------------- |
| Test framework        | Playwright with TypeScript |
| Execution environment | Docker Compose             |
| Workers               | 1                          |
| Tests passed          | 241                        |
| Tests failed          | 0                          |
| Execution duration    | Approximately 11.9 minutes |

The complete suite passed successfully in the containerised environment.

This result verifies local Docker-based integration testing. It does not, by itself, establish that the Docker workflow has been integrated into or executed successfully by GitHub Actions.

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
- A foundation for future Docker-based CI/CD integration and orchestration.

## 11. CI/CD Workflow Summary

| Workflow               | Trigger                         | Main responsibility                      |
| ---------------------- | ------------------------------- | ---------------------------------------- |
| Playwright Tests       | Push, pull request, manual      | Browser automation                       |
| Production CI Pipeline | Push and pull request to `main` | Linting, formatting and production build |
| Deploy Preview         | Pull request                    | Preview deployment                       |
| Production Deploy      | Push to `main`                  | Production deployment                    |

Docker Compose currently provides a separately verified local containerised test environment.

### 11.1 Current Verification Status

| Capability                         | Verification status  |
| ---------------------------------- | -------------------- |
| GitHub Actions Playwright workflow | Documented workflow  |
| Production CI workflow             | Documented workflow  |
| Preview deployment workflow        | Documented workflow  |
| Production deployment workflow     | Documented workflow  |
| Docker image build                 | Verified locally     |
| Docker Compose configuration       | Validated locally    |
| Application containers             | Health checks passed |
| Docker Playwright test suite       | 241 passed, 0 failed |

## 12. Quality Assurance Benefits

The CI/CD and containerisation setup provides:

- Automated browser regression testing.
- Cross-browser verification.
- Early detection of TypeScript errors.
- Backend and frontend integration verification.
- Production build validation.
- Pull request preview environments.
- Automated production deployment.
- Reproducible Docker-based application and test environments.
- Test failure evidence through reports and logs.

## 13. Conclusion

The Victora QA Automation project combines GitHub Actions, Playwright, TypeScript, Django REST Framework, React, Vite, Netlify and Docker.

The dedicated Playwright workflow provides automated browser coverage, while the production CI workflow validates code quality and build readiness.

Separate preview and production deployment workflows support controlled application delivery.

Docker Compose provides a locally verified containerised environment for the frontend, backend, database and automated test suite.

Together, these capabilities establish a strong foundation for software quality assurance, repeatable testing and future CI/CD improvements.
