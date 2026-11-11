# Integration 3 â€“ Advanced Automation and Platform Improvement

**Project:** Victora Software Technology Ltd
**Repository:** `victora-website`
**Working branch:** `automation/playwright-framework`
**Sprint:** Integration 3
**Theme:** Advanced Automation and Platform Improvement

---

## 1. Sprint objective

Extend the existing Victora QA Automation Framework beyond functional UI and API automation by introducing business-readable BDD scenarios, performance testing, monitoring and observability, CI/CD improvements, and Kubernetes deployment orchestration.

The objective is to establish a quality engineering environment in which application functionality, performance, infrastructure and deployment processes can be validated and monitored.

The sprint builds on the existing Playwright, TypeScript, Django REST, React/Vite, Docker Compose and GitHub Actions foundation. It aims to demonstrate how different quality engineering practices can work together within a realistic software delivery lifecycle.

## 2. Current foundation

The following capabilities are already implemented and must be preserved:

- Playwright with TypeScript and Chromium, Firefox and WebKit projects.
- UI, API and UI-to-API integration coverage.
- Page Object Model architecture and reusable test fixtures.
- API testing and backend data verification.
- Authentication and unauthenticated API test coverage.
- Docker Compose application and QA test environment.
- Containerised PostgreSQL, Django backend and React frontend.
- GitHub Actions workflow validation.
- Native Playwright and Docker-based Playwright execution.
- Native and Docker-based Cucumber/BDD execution.
- Independent native and Docker QA jobs running in parallel in GitHub Actions.
- Playwright test reports and execution artefacts.
- Separate production CI, preview deployment and production deployment workflows.

**Milestone status:**

- **US5.14 â€“ Containerised Test Environment:** Completed.
- **US5.15 â€“ BDD/Cucumber Automation:** Implemented and verified.
- **US5.17 â€“ CI/CD Container Integration:** Partially implemented. Native and Docker automated test pipelines are operational; image publishing and Kubernetes deployment integration remain outstanding.
- **US5.16, US5.18, US5.19 and US5.20:** Not yet implemented.

The existing implementation is the baseline for the remaining sprint work. Completed capabilities should be extended rather than unnecessarily rebuilt.

## 3. Sprint backlog

### US5.14 â€“ Containerised Test Environment

**Priority:** High
**Status:** <u>Completed â€“ existing milestone</u>

**User story**

As a QA Automation Engineer, I want the application and automated testing environment to run in containers so that tests can be executed consistently across development and CI environments.

**Acceptance criteria**

- [x] Create Dockerfile for the React frontend.
- [x] Create Dockerfile for the Django backend.
- [x] Configure Docker Compose for frontend, backend and database.
- [x] Configure environment variables and secrets safely.
- [x] Ensure database migrations run correctly.
- [x] Install and configure Playwright browser dependencies.
- [x] Run automated Playwright tests against the containerised application.
- [x] Configure container health checks and service dependencies.
- [x] Document container build, startup and shutdown commands.
- [x] Verify consistent execution locally and in CI.

**Definition of done**

The application and Playwright environment run through Docker Compose, with successful local and CI execution.

**Completion evidence**

- Docker Compose provides the application and QA test environment.
- The QA container uses a Playwright-compatible base image.
- The containerised Playwright suite has been executed successfully.
- The existing Docker foundation is reused by the Cucumber implementation and CI pipeline.

This milestone is complete. Preserve the implementation and test evidence; do not repeat this work unnecessarily.

---

### US5.15 â€“ BDD / Cucumber Automation

**Priority:** High
**Status:** <u>Implemented â€“ local, Docker and CI execution verified</u>

**User story**

As a QA Engineer, I want automated tests expressed using Gherkin and Cucumber so that business-readable scenarios can be understood by both technical and non-technical stakeholders.

#### Implementation

Cucumber has been integrated into the existing Playwright TypeScript automation project as a separate BDD execution path.

The implementation reuses existing framework components rather than creating a duplicate browser automation framework.

Reused components include:

- Playwright browser automation.
- The existing Technology Review page object.
- Existing API client functionality.
- TypeScript test data structures.
- Environment configuration.
- Existing frontend and backend test infrastructure.

The BDD implementation uses:

- Cucumber.js for Gherkin scenario execution.
- Gherkin feature files to describe business behaviour.
- TypeScript step definitions.
- A custom Cucumber World for scenario state.
- Cucumber hooks for browser setup and teardown.
- Failure screenshot attachments.
- Real browser form submissions.
- Backend API verification of submitted information.

#### Key implementation files

| Component                 | File                                                                 |
| ------------------------- | -------------------------------------------------------------------- |
| Cucumber configuration    | `qa-automation/cucumber.cjs`                                         |
| Technology Review feature | `qa-automation/features/technology-review/technology-review.feature` |
| Step definitions          | `qa-automation/step-definitions/technology-review.steps.ts`          |
| Browser hooks             | `qa-automation/support/hooks.ts`                                     |
| Scenario World            | `qa-automation/support/world.ts`                                     |
| BDD test data             | `qa-automation/helpers/data/technologyReviewBddData.ts`              |
| Shared page object        | `qa-automation/pages/TechnologyReviewPage.ts`                        |
| Shared API client         | `qa-automation/api/apiClient.ts`                                     |

The BDD suite is executed through the `test:bdd` npm script and its Cucumber configuration. It remains a separate execution path from the standard Playwright test runner while sharing the same underlying framework capabilities.

#### Acceptance criteria

- [x] Configure Cucumber with the existing Playwright TypeScript framework.
- [x] Create Gherkin feature files.
- [x] Define business-readable scenarios.
- [x] Implement reusable step definitions.
- [x] Automate positive scenarios.
- [x] Automate negative scenarios.
- [x] Cover required-field validation.
- [x] Cover malformed email addresses.
- [x] Cover invalid website URLs.
- [x] Verify optional company and website fields.
- [x] Verify successful lead creation and backend persistence.
- [x] Verify submitted customer and dropdown information.
- [x] Configure browser setup and teardown hooks.
- [x] Configure execution output and failure screenshot attachments.
- [x] Execute the full Cucumber suite successfully.
- [x] Execute Cucumber inside the Docker QA container.
- [x] Integrate Cucumber into the native GitHub Actions pipeline.
- [x] Integrate Cucumber into the Docker GitHub Actions pipeline.
- [x] Verify both CI execution paths successfully.
- [x] Document BDD configuration and execution commands.
- [ ] Add a dedicated HTML or JSON Cucumber report.

#### Implemented feature coverage

The Technology Review feature contains 19 executed scenarios, including:

1. Successful Technology Review submissions.
2. Required-field validation.
3. Invalid email address rejection.
4. Multiple malformed email address examples.
5. Optional website submission.
6. Invalid website URL rejection.
7. Optional company name submission.
8. Alternative valid dropdown selections.
9. Backend lead creation and persistence.
10. Independent API verification of submitted lead information.

Scenario outlines are used where appropriate to test multiple invalid input examples without duplicating step definitions.

#### Test execution evidence

**Cucumber / BDD**

| Execution                                   |                  Result |
| ------------------------------------------- | ----------------------: |
| TypeScript compilation (`npx tsc --noEmit`) |                  Passed |
| Cucumber dry-run                            | 19 scenarios recognised |
| Cucumber dry-run steps                      |    148 steps recognised |
| Full local BDD execution                    |     19 scenarios passed |
| Full local BDD execution steps              |        148 steps passed |
| Docker BDD execution                        |     19 scenarios passed |
| Docker BDD execution steps                  |        148 steps passed |
| GitHub Actions native BDD pipeline          |              Successful |
| GitHub Actions Docker BDD pipeline          |              Successful |

The dry-run confirms that the feature files and step definitions are discovered and matched. The scenarios and steps are skipped during a dry-run by design; the full execution provides the passing test evidence.

**Existing Playwright regression coverage**

The existing targeted integration and regression suite results have also been recorded:

| Test suite               | Recorded result |
| ------------------------ | --------------: |
| UI/API integration suite |       19 passed |
| Regression suite         |       22 passed |

The integration suite executes across Chromium, Firefox and WebKit. These targeted results are separate from the full Playwright execution result below.

**Full Docker Playwright execution**

| Execution                        |     Result |
| -------------------------------- | ---------: |
| Full local Docker Playwright run | 241 passed |
| Failed tests                     |          0 |

The 241 passed result relates to the Playwright suite, not the Cucumber scenario count. Cucumber has its own separate result of 19 scenarios and 148 steps passed.

#### Execution commands

Run commands from the `qa-automation` directory unless otherwise stated.

```powershell
# TypeScript compilation check
npx tsc --noEmit

# Check feature and step-definition discovery
npm run test:bdd -- --dry-run

# Execute validation scenarios
npm run test:bdd -- --tags "@validation"

# Execute all BDD scenarios
npm run test:bdd

# Execute existing Playwright integration suite
npm run test:integration

# Execute existing Playwright regression suite
npm run test:regression
```

**Docker BDD execution**

Run from the repository root:

```powershell
docker compose --env-file .env.docker -f docker-compose.yml --profile test run --build --rm qa npm run test:bdd
```

**Docker Playwright execution**

The QA container's default command runs Playwright:

```powershell
docker compose --env-file .env.docker -f docker-compose.yml --profile test run --build --rm qa
```

#### Definition of done

Cucumber executes Gherkin scenarios through the existing Playwright TypeScript environment.

Reusable step definitions support positive and negative testing. Browser-native validation is verified, successful submissions are checked against the backend API, and the existing Playwright integration and regression suites continue to operate.

The implementation has been verified locally, inside Docker and through both GitHub Actions test pipelines.

A dedicated Cucumber HTML or JSON reporting configuration remains a future improvement. The current Cucumber configuration uses terminal progress output and failure screenshot attachments; it should not be described as having a separate HTML Cucumber report.

---

### US5.16 â€“ Kubernetes Deployment and Orchestration

**Priority:** High
**Status:** <u>Not started</u>

**User story**

As a QA Automation Engineer, I want to understand and validate the application in a Kubernetes environment so that I can support scalable deployments and automated testing.

#### Acceptance criteria

- [ ] Configure a local Kubernetes environment.
- [ ] Create Kubernetes Deployment manifests.
- [ ] Configure frontend and backend deployments.
- [ ] Configure Kubernetes Services.
- [ ] Configure ConfigMaps and Secrets.
- [ ] Configure readiness and liveness probes.
- [ ] Configure replica counts.
- [ ] Configure persistent storage where required.
- [ ] Deploy the containerised application.
- [ ] Validate application availability.
- [ ] Execute automated smoke tests against the deployed environment.
- [ ] Demonstrate scaling and deployment updates.
- [ ] Document deployment and troubleshooting procedures.

**Suggested tools:** Kubernetes, kubectl, Docker Desktop Kubernetes or Minikube. Helm can be considered as a later enhancement.

**Definition of done**

Victora deploys into a local Kubernetes environment, services are accessible, and automated Playwright smoke tests pass against the deployed application.

---

### US5.17 â€“ CI/CD Container Integration

**Priority:** High
**Status:** <u>Partially implemented â€“ native and Docker test pipelines operational</u>

**User story**

As a QA Automation Engineer, I want the CI/CD pipeline to build and test Docker images so that application changes are validated consistently before deployment.

#### Completed acceptance criteria

- [x] Integrate Docker build and Compose validation into GitHub Actions.
- [x] Run automated tests against containerised services.
- [x] Publish test reports and execution artefacts.
- [x] Implement pipeline failure handling.
- [x] Run native and Docker Playwright jobs independently in parallel.
- [x] Integrate Cucumber execution into the native test pipeline.
- [x] Integrate Cucumber execution into the Docker test pipeline.
- [x] Validate both Playwright and Cucumber execution paths successfully.
- [x] Verify successful GitHub Actions execution of the native and Docker test pipelines.

#### Current CI/CD implementation

The existing GitHub Actions QA workflow includes:

- Workflow validation.
- A native Playwright and Cucumber test job.
- A Docker Playwright and Cucumber test job.
- Independent execution of the native and Docker QA jobs after workflow validation.
- Test report and execution artefact publication.

The native job executes the test suites against the locally started application services.

The Docker job builds and executes the QA container against the containerised application environment using Docker Compose.

The Cucumber Docker command is:

```powershell
docker compose --env-file .env.docker -f docker-compose.yml --profile test run --build --rm qa npm run test:bdd
```

The existing Playwright and Cucumber test execution paths are both covered by the QA pipeline.

The workflow retains the existing Playwright artefact names, including:

- `playwright-results`
- `docker-playwright-results`

Playwright HTML reports and test-result artefacts remain part of the existing reporting process.

**Important distinction:** The QA testing workflow and the production delivery workflows are related but separate parts of the wider CI/CD architecture.

The repository also has separate production CI, preview deployment and production deployment workflows supporting code quality and application delivery. These should be maintained and documented as distinct delivery processes rather than treated as part of the native/Docker QA test jobs.

#### Remaining acceptance criteria

- [ ] Configure consistent Docker image tagging.
- [ ] Explore publishing images to a container registry.
- [ ] Define image versioning and retention.
- [ ] Integrate validated image publishing into the delivery pipeline.
- [ ] Integrate deployment to Kubernetes.
- [ ] Validate deployment through automated smoke tests.
- [ ] Document the complete build, test and deployment pipeline.
- [ ] Establish clear separation between test, preview and production deployment environments.

**Definition of done**

GitHub Actions builds and validates the agreed application images, publishes versioned images where required, deploys a validated image to Kubernetes, and executes automated smoke tests against the deployment.

The native and Docker QA execution paths are already operational. The remaining work is primarily image lifecycle management and deployment orchestration.

---

### US5.18 â€“ Performance Testing with k6

**Priority:** High
**Status:** <u>Not started</u>

**User story**

As a QA Automation Engineer, I want to perform automated load and performance testing against the Victora application so that I can evaluate application responsiveness, stability and scalability under different user loads.

#### Acceptance criteria

- [ ] Install and configure k6.
- [ ] Create a dedicated performance testing directory.
- [ ] Identify critical APIs and user journeys.
- [ ] Create reusable performance test scripts.
- [ ] Configure virtual users and load profiles.
- [ ] Implement baseline load testing.
- [ ] Implement stress testing.
- [ ] Implement spike testing.
- [ ] Implement endurance testing.
- [ ] Capture response times, throughput and error rates.
- [ ] Configure measurable performance thresholds.
- [ ] Record baseline performance results.
- [ ] Identify and document performance bottlenecks.
- [ ] Integrate selected performance tests into CI/CD.
- [ ] Document test execution and results.

**Initial target journeys**

- API authentication.
- CRM lead creation.
- Technology Review submission.
- Discovery-call operations.

**Metrics**

- Average response time.
- P90, P95 and P99 response times.
- Requests per second.
- Failed request percentage.
- Virtual-user concurrency.
- Throughput under different load profiles.

**Definition of done**

Repeatable k6 scripts execute, baseline results and thresholds are recorded, and findings are documented.

Use dedicated test data and avoid uncontrolled load against production services.

---

### US5.19 â€“ Application Monitoring and Observability

**Priority:** High
**Status:** <u>Not started</u>

**User story**

As a QA Automation Engineer, I want to monitor application performance and infrastructure metrics through Prometheus and Grafana so that I can identify performance degradation, resource constraints and potential application failures.

#### Acceptance criteria

- [ ] Configure Prometheus.
- [ ] Configure application and infrastructure metrics collection.
- [ ] Configure suitable Django application metrics.
- [ ] Configure container resource monitoring.
- [ ] Integrate Prometheus with Grafana.
- [ ] Create a Victora application monitoring dashboard.
- [ ] Visualise CPU and memory utilisation.
- [ ] Monitor API request rates.
- [ ] Monitor API response times.
- [ ] Monitor HTTP error rates.
- [ ] Configure dashboard time ranges and filters.
- [ ] Establish monitoring baselines.
- [ ] Configure selected performance alerts.
- [ ] Document monitoring configuration and dashboard usage.

**Suggested tools**

- Prometheus for metrics collection.
- Grafana for dashboards and visualisation.
- Node Exporter for host metrics.
- cAdvisor for container metrics.
- k6 for load generation.

**Definition of done**

Prometheus collects relevant metrics, Grafana displays them in a working dashboard, and k6 test activity can be correlated with observed system behaviour.

---

### US5.20 â€“ Jenkins CI/CD Pipeline Integration

**Priority:** Medium
**Status:** <u>Not started</u>

**User story**

As a QA Automation Engineer, I want to configure a Jenkins pipeline to execute automated tests and build containerised applications so that I can demonstrate CI/CD automation using an additional industry-standard pipeline platform.

#### Acceptance criteria

- [ ] Install and configure Jenkins.
- [ ] Connect Jenkins to the Victora repository.
- [ ] Configure Git integration and secure credentials.
- [ ] Configure Docker integration.
- [ ] Create a Jenkins pipeline using a Jenkinsfile.
- [ ] Implement source checkout and dependency installation.
- [ ] Build the application and Docker images.
- [ ] Start application services.
- [ ] Execute Playwright and API tests.
- [ ] Execute Cucumber BDD tests.
- [ ] Execute selected k6 performance tests.
- [ ] Publish automated test reports.
- [ ] Configure pipeline failure handling.
- [ ] Configure pipeline stages and cleanup.
- [ ] Document Jenkins pipeline configuration and execution.

**Suggested stages**

Checkout, install, build, Docker image build, application startup, Playwright tests, API tests, Cucumber tests, performance tests, report publication and cleanup.

**Definition of done**

Jenkins executes an automated pipeline against Victora, builds the environment, runs the agreed test suites and publishes reports.

**Scope clarification**

GitHub Actions remains the existing primary CI/CD platform. Jenkins is introduced as a complementary learning and demonstration platform, not as an unnecessary replacement.

---

## 4. Recommended implementation sequence

The implementation order follows dependencies rather than story numbering.

| Sequence | User story | Focus                                             | Status                   |
| -------: | ---------- | ------------------------------------------------- | ------------------------ |
|        1 | US5.14     | Containerised test environment                    | Completed                |
|        2 | US5.15     | BDD/Cucumber automation                           | Implemented and verified |
|        3 | US5.18     | Performance testing with k6                       | Pending                  |
|        4 | US5.19     | Prometheus and Grafana observability              | Pending                  |
|        5 | US5.16     | Kubernetes deployment and orchestration           | Pending                  |
|        6 | US5.17     | Image publishing and Kubernetes CI/CD integration | Partially implemented    |
|        7 | US5.20     | Jenkins pipeline integration                      | Pending                  |

**Implementation rationale**

1. Preserve the completed Docker foundation.
2. Maintain BDD/Cucumber as a working capability alongside Playwright.
3. Establish performance baselines before introducing monitoring dashboards.
4. Use Prometheus and Grafana to observe the application under controlled load.
5. Introduce Kubernetes once the containerised application and test environment are sufficiently established.
6. Extend GitHub Actions to manage validated image publishing and deployment.
7. Introduce Jenkins as a complementary CI/CD demonstration after the primary pipeline is stable.

This sequence avoids spending time building orchestration around an application and test environment that have not yet been fully validated.

## 5. Proposed technical architecture

The target architecture brings together the existing application, functional automation, BDD, performance testing, observability and delivery automation.

```text
                    VICTORA APPLICATION
                            |
              +-------------+-------------+
              |                           |
          React / Vite                Django REST API
              |                           |
              +-------------+-------------+
                            |
                        PostgreSQL
                            |
                     Docker Compose
                            |
             +--------------+--------------+
             |              |              |
          Frontend       Backend           QA
                                           |
                              +------------+------------+
                              |            |            |
                         Playwright    Cucumber        k6
                              |            |            |
                              +------------+------------+
                                           |
                                   Quality Validation


                    PERFORMANCE AND OBSERVABILITY
                            |
                  +---------+---------+
                  |                   |
                  k6               Application
                  |                 Metrics
                  |                   |
                  +---------+---------+
                            |
                        Prometheus
                            |
                         Grafana
                            |
                    Monitoring Dashboards


                       CI/CD AUTOMATION
                            |
              +-------------+-------------+
              |                           |
         GitHub Actions                 Jenkins
         (Primary CI/CD)           (Complementary)
              |
      +-------+--------------------+
      |                            |
  Native QA Pipeline          Docker QA Pipeline
      |                            |
  Playwright + BDD            Playwright + BDD
      |                            |
      +-------------+--------------+
                    |
             Test Results
                    |
          Validated Build / Image
                    |
           Container Registry
                    |
               Kubernetes
                    |
          Automated Smoke Tests
```

**Architecture principles**

- Playwright remains the primary browser automation framework.
- Cucumber provides a business-readable BDD layer that reuses existing framework components.
- k6 provides performance and load testing independently of functional test execution.
- Prometheus and Grafana provide infrastructure and application observability.
- GitHub Actions remains the primary CI/CD platform.
- Docker provides consistent application and QA execution environments.
- Kubernetes provides the planned orchestration and deployment environment.
- Jenkins provides an additional CI/CD learning and demonstration platform.

The diagram represents the target architecture. Kubernetes, k6, Prometheus/Grafana and Jenkins are planned capabilities, not completed implementations.

## 6. Sprint deliverables

The intended deliverables for Integration 3 are:

- [x] Containerised application and QA test environment.
- [x] BDD/Gherkin automation suite integrated with Playwright.
- [x] Reusable Cucumber step definitions and browser hooks.
- [x] Successful local Cucumber execution.
- [x] Successful Docker Cucumber execution.
- [x] Native and Docker Cucumber CI integration.
- [x] Successful native and Docker GitHub Actions test pipelines.
- [ ] k6 performance test suite and recorded baseline.
- [ ] Prometheus metrics collection.
- [ ] Grafana monitoring dashboard.
- [ ] Jenkins pipeline with automated test execution.
- [ ] Kubernetes manifests and working local deployment.
- [ ] Extended GitHub Actions image publishing and deployment workflow.
- [ ] Automated smoke tests against the Kubernetes environment.
- [ ] Updated technical documentation and execution evidence.

The completed deliverables are the foundation for the remaining sprint work.

## 7. Sprint definition of done

Integration 3 will be considered complete when:

- [x] The containerised application and QA environment remain operational.
- [x] Existing Playwright UI and API automation remains operational.
- [x] BDD scenarios execute successfully.
- [x] Cucumber runs successfully in the native environment.
- [x] Cucumber runs successfully in Docker.
- [x] Native and Docker QA pipelines execute successfully in GitHub Actions.
- [ ] Performance tests produce repeatable results and documented baselines.
- [ ] Monitoring dashboards display relevant application and infrastructure metrics.
- [ ] Jenkins executes the agreed pipeline stages.
- [ ] Victora deploys successfully into Kubernetes.
- [ ] Automated smoke tests pass against the Kubernetes deployment.
- [ ] CI/CD failures are reported clearly.
- [ ] Image versioning and publishing are documented and operational.
- [ ] Technical documentation is updated and committed.

The completed criteria above represent current evidence. The remaining criteria define the outstanding sprint work.

## 8. Future enhancements â€“ outside initial sprint scope

The following are potential extensions once the core sprint objectives have been delivered:

- Helm charts and advanced Kubernetes configuration.
- Horizontal Pod Autoscaling.
- Production Kubernetes deployment.
- OWASP ZAP security automation.
- OpenTelemetry distributed tracing.
- Advanced performance regression gates.
- Multi-environment deployment strategies.
- Blue-green and canary deployment strategies.
- Automated rollback and deployment health checks.
- Advanced test analytics and historical trend reporting.

These enhancements should be prioritised after the core functional, performance, observability and delivery capabilities are stable.

## 9. Current implementation summary

The project has progressed beyond a conventional Playwright-only automation framework.

The completed work now includes:

**Functional automation:** Playwright with TypeScript, Page Object Model, reusable fixtures, UI/API integration and cross-browser execution.

**BDD automation:** Cucumber and Gherkin scenarios integrated with the existing Playwright framework, with 19 scenarios and 148 steps passing.

**Containerisation:** Docker Compose provides a repeatable application and QA execution environment.

**CI automation:** GitHub Actions verifies both native and Docker-based Playwright and Cucumber execution paths.

**Delivery workflows:** Separate production CI, preview deployment and production deployment workflows support application delivery.

The full local Docker Playwright run recorded 241 passed tests and zero failures. The Cucumber suite independently recorded 19 passed scenarios and 148 passed steps. Both native and Docker Cucumber pipelines have also been verified through GitHub Actions.

The project now has a working foundation for repeatable automated testing across native and containerised environments.

The remaining work is to extend this foundation into performance testing, observability, Kubernetes orchestration, image lifecycle management and complementary Jenkins automation.

## 10. Sprint vision

Transform Victora from a containerised application with functional test automation into a demonstrable quality engineering platform covering functional automation, BDD, performance testing, observability, CI/CD and container orchestration.

The longer-term objective is to demonstrate not only that the application works, but that its behaviour, performance, infrastructure and deployment process can be validated consistently and confidently.
