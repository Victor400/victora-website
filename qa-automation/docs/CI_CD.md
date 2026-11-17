# Victora QA Automation â€” CI/CD Documentation

**Project:** Victora Software Technology Ltd
**Repository:** `victora-website`
**CI/CD platform:** GitHub Actions
**Automation frameworks:** Playwright with TypeScript and Cucumber.js (BDD)
**Containerisation:** Docker and Docker Compose

---

## 1. Introduction

This document describes the Continuous Integration and Continuous Deployment (CI/CD) workflows used by the Victora website and QA automation project.

GitHub Actions automates code validation, browser-based testing, build verification and deployment.

The project includes both a native test execution environment and a Docker Compose environment that containerises the frontend, backend, database and QA test runner.

The native and Docker-based test environments provide complementary ways to validate the application:

- Native execution supports browser automation directly on the GitHub-hosted runner.
- Docker execution validates the application and browser automation within containerised services.
- Workflow validation checks the GitHub Actions configuration before either test execution job starts.
- Playwright provides UI, API, integration and regression testing.
- Cucumber provides business-readable, behaviour-driven acceptance testing using Gherkin scenarios.

These workflows help identify defects early, maintain software quality, improve test reproducibility and reduce repetitive manual checks.

## 2. GitHub Actions Workflows

The repository contains four main GitHub Actions workflows:

| Workflow file                          | Purpose                                                                                                  |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `.github/workflows/playwright.yml`     | Validates workflow configuration and executes native and Docker-based Playwright and Cucumber automation |
| `.github/workflows/ci.yml`             | Runs production code quality and build checks                                                            |
| `.github/workflows/deploy-preview.yml` | Builds and deploys pull request previews                                                                 |
| `.github/workflows/deploy.yml`         | Builds and deploys the production application                                                            |

Each workflow has a separate responsibility.

The Playwright workflow provides the automated QA pipeline, while the other workflows support production code validation and application delivery.

## 3. Playwright and Cucumber Automation Workflow

**File:** `.github/workflows/playwright.yml`

The dedicated QA workflow provides automated testing through two execution environments:

1. Native GitHub Actions execution.
2. Docker-based GitHub Actions execution.

A workflow-validation job runs before either test execution job.

Both execution environments run the Playwright and Cucumber test suites.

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
- Cucumber.js with TypeScript step definitions.
- Django backend.
- Vite frontend.

The job has a maximum execution time of 60 minutes.

The Docker execution job uses Docker Compose to build and run the application services and QA test runner in containers.

### 3.3 Dependency Installation

The native workflow:

1. Checks out the repository.
2. Configures Node.js and Python.
3. Installs root project dependencies using `npm ci`.
4. Installs QA automation dependencies using `npm ci`.
5. Installs backend Python requirements.
6. Installs the required Playwright browsers and system dependencies.

Dependency installation uses lockfiles and the backend requirements file to provide a reproducible environment.

Cucumber.js and its supporting TypeScript dependencies are installed through the QA automation project's dependency configuration.

### 3.4 TypeScript Validation

Before executing the browser tests, the workflow runs:

```bash
npx tsc --noEmit
```

This checks TypeScript files for compilation errors without generating JavaScript output.

The validation includes the TypeScript automation code and BDD step definitions.

### 3.5 Backend Preparation

The native workflow prepares the Django backend by:

- Applying database migrations.
- Configuring CI-specific environment settings.
- Creating a dedicated CRM test user.
- Reading CRM credentials from GitHub Actions secrets.

The workflow fails if the required CRM credentials are missing.

### 3.6 Application Startup

Both application services are started before native browser testing.

| Service        | Address                 |
| -------------- | ----------------------- |
| Django backend | `http://127.0.0.1:8000` |
| Vite frontend  | `http://127.0.0.1:5173` |

The workflow waits for both services to become available before starting the automated test suites.

### 3.7 Native Playwright Execution

The native workflow runs the complete Playwright test suite with CI configuration enabled.

The Playwright configuration applies:

- One worker in CI.
- Two retries for failed tests.
- Chromium, Firefox and WebKit projects.
- Authentication setup before dependent browser projects.
- Screenshots on failure.
- Trace and video retention on failure.

The complete discovered Playwright inventory consists of 241 test instances, including the authentication setup test.

### 3.8 Native Cucumber BDD Execution

The native workflow also executes the Cucumber BDD suite.

The command is:

```bash
npm run test:bdd
```

The BDD suite currently covers the Technology Review workflow through:

- 1 Gherkin feature file.
- 19 scenarios.
- 148 steps.
- TypeScript step definitions.
- Shared Cucumber World context.
- Browser lifecycle hooks.
- Failure screenshot attachments.

Cucumber uses the existing Playwright browser automation and reuses the Technology Review page object and shared API client.

The current BDD execution uses Chromium and is separate from the three Playwright browser projects.

### 3.9 Workflow Validation

The Playwright workflow includes a dedicated workflow-validation job.

This job uses **Actionlint v1.7.12** to validate GitHub Actions workflow configuration before test execution.

The validation process:

1. Downloads the pinned Actionlint v1.7.12 release.
2. Validates the workflow files.
3. Stops the downstream test jobs if validation fails.

Both the native and Docker test jobs depend on successful workflow validation.

This establishes the following execution sequence:

1. Workflow validation.
2. Native Playwright and Cucumber testing.
3. Docker Playwright and Cucumber testing.

The native and Docker test jobs run in parallel after validation succeeds.

This helps detect workflow configuration errors before the more resource-intensive testing jobs begin.

### 3.10 Docker Playwright and Cucumber CI Execution

The Docker job executes the application and automated tests through Docker Compose.

The job performs the following operations:

1. Checks out the repository.
2. Prepares the required Docker environment configuration.
3. Creates `.env.docker` using GitHub Actions secrets.
4. Validates the Docker Compose configuration.
5. Builds and starts the required application services.
6. Creates the dedicated CRM test user.
7. Executes the Playwright QA suite.
8. Executes the Cucumber BDD suite.
9. Collects service diagnostics if execution fails.
10. Uploads Docker Playwright reports and test results.
11. Stops and removes the Docker containers.
12. Removes the temporary `.env.docker` configuration.

The Docker job uses the dedicated containerised application environment rather than relying on locally running development servers.

The Cucumber command executed inside the QA container is:

```bash
docker compose --env-file .env.docker -f docker-compose.yml --profile test run --build --rm qa npm run test:bdd
```

This validates both browser automation approaches within the containerised environment.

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

This workflow does not execute the Playwright or Cucumber browser suites. Browser automation is handled by the dedicated QA workflow.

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

### 7.1 Native QA Secrets

The native QA workflow uses:

- `CRM_USERNAME`
- `CRM_PASSWORD`

### 7.2 Docker QA Secrets

The Docker QA workflow additionally uses:

- `DOCKER_SECRET_KEY`
- `DOCKER_POSTGRES_PASSWORD`

The Docker workflow also uses the CRM credentials required to create and authenticate the dedicated test user.

### 7.3 Application Environment Configuration

The automation framework uses environment-specific configuration such as:

- `BASE_URL`
- `API_BASE_URL`
- `CI`
- `CRM_USERNAME`
- `CRM_PASSWORD`

The Cucumber CI execution also uses:

- `CUCUMBER_HEADLESS`

The Docker QA environment uses the container network addresses:

- `BASE_URL=http://frontend`
- `API_BASE_URL=http://frontend/api`

### 7.4 Deployment Configuration

The deployment workflows use the required Netlify credentials and GitHub token.

### 7.5 Security Practices

- Never commit credentials to Git.
- Never include passwords or tokens in test reports.
- Store CI credentials in GitHub repository or environment secrets.
- Use dedicated test accounts rather than personal accounts.
- Keep local `.env` files out of source control.
- Use `.env.example` and `.env.docker.example` to document required configuration without exposing actual secrets.
- Generate temporary CI environment files from GitHub Actions secrets rather than storing credentials in the repository.
- Remove temporary Docker environment configuration during workflow cleanup.

## 8. Test Reports and Artifacts

The QA workflow uploads test outputs as GitHub Actions artifacts.

Native and Docker executions upload separate artifacts so that their results can be reviewed independently.

### 8.1 Native QA Artifact

**Artifact name:** `playwright-results`

The native job uploads:

- `playwright-report/`
- `test-results/`
- Django backend logs.
- Vite frontend logs.

These outputs support investigation of failed tests and provide evidence of native browser test execution.

The Playwright HTML report provides the structured browser-test report.

Cucumber currently uses terminal progress output and failure screenshot attachments. A dedicated Cucumber HTML or JSON report has not yet been configured.

### 8.2 Docker QA Artifact

**Artifact name:** `docker-playwright-results`

The Docker job uploads:

- `qa-automation/playwright-report/`
- `qa-automation/test-results/`

These outputs provide evidence of Playwright browser automation executed against the containerised application.

Cucumber execution results are available through the Docker job logs. Failure screenshots are attached through the Cucumber hooks and are subject to the workflow's available output and artifact handling.

A dedicated Cucumber report artifact remains a future improvement.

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

The project includes a Docker Compose environment for running the Victora application and QA automation framework in containers.

This provides a consistent environment for validating the integration between the frontend, backend, database and automated test runner.

### 10.1 Container Architecture

The Docker Compose environment contains the following services:

| Service    | Technology                       | Responsibility                                            |
| ---------- | -------------------------------- | --------------------------------------------------------- |
| `db`       | PostgreSQL 16                    | Persistent application database                           |
| `migrate`  | Django                           | Applies database migrations and prepares application data |
| `backend`  | Django REST Framework            | Provides application APIs                                 |
| `frontend` | React/Vite application container | Provides the frontend application                         |
| `qa`       | Playwright 1.63.0                | Executes automated browser and API tests                  |

The QA service provides the browser automation environment used by both Playwright and Cucumber.

### 10.2 Container Build Strategy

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

The QA service uses the installed Cucumber dependencies when executing the BDD command.

The Docker Compose configuration manages the frontend, backend, database and test runner as separate services.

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

Docker Compose starts the database, performs migrations and starts the application services in dependency order.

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

### 10.6 Running Cucumber in Docker

Execute the BDD suite using:

```bash
docker compose --env-file .env.docker -f docker-compose.yml --profile test run --build --rm qa npm run test:bdd
```

The command overrides the QA container's default Playwright command and executes Cucumber instead.

The BDD suite uses the same containerised application environment and shared automation dependencies.

### 10.7 Local Docker Test Execution Results

**Local Docker verification â€” 9 November 2026**

| Metric                | Result                     |
| --------------------- | -------------------------- |
| Test framework        | Playwright with TypeScript |
| Execution environment | Docker Compose             |
| Workers               | 1                          |
| Tests passed          | 241                        |
| Tests failed          | 0                          |
| Execution duration    | Approximately 11.9 minutes |

The complete Playwright suite passed successfully in the local containerised environment.

Cucumber was also verified separately in Docker:

| Metric           | Result |
| ---------------- | -----: |
| Scenarios passed |     19 |
| Steps passed     |    148 |

These results confirm that both automation execution paths can run successfully against the Docker-based application environment.

The local results are recorded separately from the GitHub Actions execution results.

### 10.8 Configuration Validation and Shutdown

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

### 10.9 Benefits of Containerisation

The Docker implementation provides:

- Consistent application and test environments.
- Isolated frontend, backend and database services.
- Reproducible application builds.
- Automated database migration and application preparation.
- Browser and API testing against the containerised application.
- Playwright and Cucumber execution within the QA container.
- Automated Docker-based test execution through GitHub Actions.
- Integration between native and containerised browser testing.
- Automated container cleanup after CI execution.
- A foundation for future Kubernetes, deployment automation and orchestration work.

## 11. CI/CD Workflow Summary

| Workflow                   | Trigger                         | Main responsibility                                          |
| -------------------------- | ------------------------------- | ------------------------------------------------------------ |
| Playwright and Cucumber QA | Push, pull request, manual      | Workflow validation, native automation and Docker automation |
| Production CI Pipeline     | Push and pull request to `main` | Linting, formatting and production build                     |
| Deploy Preview             | Pull request                    | Preview deployment                                           |
| Production Deploy          | Push to `main`                  | Production deployment                                        |

### 11.1 QA Workflow Execution Sequence

The Playwright and Cucumber workflow follows this execution sequence:

1. GitHub Actions starts the workflow.
2. Actionlint validates the workflow configuration.
3. If validation succeeds, the native and Docker test jobs start in parallel.
4. The native job prepares the Django and Vite services.
5. The native job executes Playwright and Cucumber.
6. The Docker job prepares the Docker environment and builds and starts the application containers.
7. The Docker job executes Playwright and Cucumber in the QA container.
8. Each job uploads its available test reports and results.
9. The Docker job performs container and temporary environment-file cleanup.

If workflow validation fails, the dependent test jobs do not proceed.

### 11.2 Current Verification Status

The following table records the verification completed for the project.

| Capability                                 | Verification status                   |
| ------------------------------------------ | ------------------------------------- |
| Actionlint workflow validation             | Passed â€” v1.7.12                    |
| Native Playwright GitHub Actions execution | Passed                                |
| Native Cucumber GitHub Actions execution   | Passed                                |
| Docker Playwright GitHub Actions execution | Passed                                |
| Docker Cucumber GitHub Actions execution   | Passed                                |
| Native Playwright report upload            | Verified                              |
| Docker Playwright report upload            | Verified                              |
| Docker Compose configuration in CI         | Validated                             |
| Docker application build and startup in CI | Successful                            |
| Docker CI cleanup                          | Successful                            |
| Local Docker Playwright execution          | 241 passed, 0 failed                  |
| Local Docker Cucumber execution            | 19 scenarios, 148 steps passed        |
| Cucumber dry-run                           | 19 scenarios and 148 steps recognised |
| Production CI workflow                     | Configured                            |
| Preview deployment workflow                | Configured                            |
| Production deployment workflow             | Configured                            |

The native and Docker GitHub Actions executions have both successfully run the Playwright and Cucumber test suites.

The local Docker Playwright verification independently recorded 241 passed tests and zero failures in approximately 11.9 minutes.

The local Docker Cucumber verification recorded 19 passed scenarios and 148 passed steps.

These results demonstrate successful testing through both native and containerised execution environments.

## 12. Quality Assurance Benefits

The CI/CD and containerisation setup provides:

- Automated browser regression testing.
- Cross-browser verification through Playwright.
- Behaviour-driven acceptance testing through Cucumber.
- Early detection of TypeScript errors.
- Backend and frontend integration verification.
- Production build validation.
- GitHub Actions workflow configuration validation.
- Native and Docker-based test execution.
- Pull request preview environments.
- Automated production deployment.
- Reproducible Docker-based application and test environments.
- Separate Playwright reports for native and Docker execution.
- Test failure evidence through reports, logs and screenshots.
- Automated Docker environment cleanup.

Together, these capabilities improve test reliability, support earlier defect detection and provide repeatable evidence of application quality.

## 13. Future Improvements

The current CI/CD pipeline provides a foundation for further improvements.

Potential enhancements include:

- Dedicated Cucumber HTML or JSON reports.
- Uploading Cucumber reports as separate GitHub Actions artifacts.
- Extending BDD coverage to additional CRM workflows.
- Adding automated accessibility checks.
- Introducing performance and load testing into the pipeline.
- Extending deployment automation and environment validation.
- Exploring Kubernetes orchestration as application infrastructure evolves.

These are future opportunities rather than capabilities currently claimed as implemented.

## 14. Conclusion

The Victora QA Automation project combines GitHub Actions, Playwright, TypeScript, Cucumber.js, Django REST Framework, React, Vite, Netlify and Docker.

The dedicated QA workflow supports workflow validation, native browser testing and Docker-based browser testing.

Actionlint validates the workflow configuration before the native and Docker test jobs run in parallel.

Both execution environments now support:

- Playwright UI, API, integration and regression testing.
- Cucumber Gherkin-based behaviour-driven acceptance testing.

Successful GitHub Actions execution has verified both the native and containerised testing pipelines. Local Docker verification has also recorded 241 passed Playwright tests and 19 passed Cucumber scenarios, covering 148 BDD steps.

Separate production CI, preview deployment and production deployment workflows support code quality and application delivery.

The project now has a working foundation for repeatable automated testing across native and containerised environments, with future opportunities to extend the delivery pipeline through Kubernetes, deployment automation and orchestration.

---

**Document:** CI/CD Documentation
**Project:** Victora Software Technology Ltd
**Repository:** `victora-website`
**CI/CD platform:** GitHub Actions
**Automation frameworks:** Playwright with TypeScript and Cucumber.js
**Containerisation:** Docker and Docker Compose
