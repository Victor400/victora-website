# Integration 3 – Advanced Automation and Platform Improvement

**Project:** Victora Software Technology Ltd  
**Repository:** `victora-website`  
**Working branch:** `automation/playwright-framework`  
**Sprint:** Integration 3  
**Theme:** Advanced Automation and Platform Improvement

## 1. Sprint objective

Extend the existing Victora QA Automation Framework beyond functional UI and API automation by introducing business-readable BDD scenarios, performance testing, monitoring and observability, CI/CD improvements, and Kubernetes deployment orchestration.

The objective is to establish a quality engineering environment in which application functionality, performance, infrastructure and deployment processes can be validated and monitored.

## 2. Current foundation

The following capabilities are already implemented and must be preserved:

- Playwright with TypeScript and Chromium, Firefox and WebKit projects.
- UI, API and UI-to-API integration coverage.
- Docker Compose application and QA test environment.
- GitHub Actions workflow validation.
- Native Playwright and Docker Playwright jobs running independently in parallel.
- Test reports and execution artefacts.

**US5.14 is recorded as completed. US5.17 is partially implemented; its remaining deployment and image-management work stays in scope.**

## 3. Sprint backlog

### US5.14 – Containerised Test Environment

**Status: Completed – existing milestone**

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

**Definition of done:** The application and Playwright environment run through Docker Compose, with successful local and CI execution. Preserve the implementation and test evidence; do not repeat this work unnecessarily.

### US5.15 - BDD / Cucumber Automation

**Priority:** High  
**Status:** Implemented - 19 scenarios and 148 steps passed

**User story**

As a QA Engineer, I want automated tests expressed using Gherkin and Cucumber so that business-readable scenarios can be understood by both technical and non-technical stakeholders.

## Implementation

Cucumber has been integrated into the existing Playwright TypeScript automation project as a separate BDD execution path.

The implementation reuses the existing:

- Playwright browser automation package.
- Technology Review page object.
- TypeScript test data structures.
- Environment configuration.
- Browser and API testing infrastructure.

The BDD implementation uses:

- Cucumber.js for Gherkin scenario execution.
- TypeScript step definitions.
- A custom Cucumber World for scenario state.
- Cucumber hooks for browser setup, teardown and failure screenshots.
- Real browser submissions and backend API verification.

## Acceptance criteria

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
- [x] Configure execution output and failure screenshot attachments.
- [x] Execute the full Cucumber suite successfully.
- [x] Integrate Cucumber execution with the existing test environment.
- [x] Document BDD configuration and execution commands.
- [ ] Add a dedicated HTML or JSON Cucumber report.

## Implemented feature coverage

The Technology Review feature contains 19 scenarios, including:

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

## Test execution evidence

### Cucumber / BDD

| Execution              |                  Result |
| ---------------------- | ----------------------: |
| TypeScript compilation |                  Passed |
| Cucumber dry-run       | 19 scenarios recognised |
| Full BDD scenarios     |               19 passed |
| Full BDD steps         |              148 passed |

### Existing Playwright regression coverage

| Test suite         |    Result |
| ------------------ | --------: |
| UI/API integration | 19 passed |
| Regression suite   | 22 passed |

The integration suite executed across Chromium, Firefox and WebKit.

The existing Playwright suites remained operational after introducing the separate Cucumber execution path.

## Execution commands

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

## Definition of done

Cucumber executes Gherkin scenarios through the existing Playwright TypeScript environment.

Reusable step definitions support positive and negative testing. Browser-native validation is verified, successful submissions are checked against the backend API, and the existing Playwright integration and regression suites continue to pass.

The implementation is documented and ready for version control.

A dedicated Cucumber HTML or JSON reporting configuration remains a future improvement.

### US5.16 – Kubernetes Deployment and Orchestration

**Priority:** High  
**Status:** Not started

**User story**

As a QA Automation Engineer, I want to understand and validate the application in a Kubernetes environment so that I can support scalable deployments and automated testing.

**Acceptance criteria**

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

**Definition of done:** Victora deploys into a local Kubernetes environment, services are accessible, and automated Playwright smoke tests pass against the deployed application.

### US5.17 – CI/CD Container Integration

**Priority:** High  
**Status:** Partially implemented – GitHub Actions native and Docker test jobs already pass.

**User story**

As a QA Automation Engineer, I want the CI/CD pipeline to build and test Docker images so that application changes are validated consistently before deployment.

**Completed acceptance criteria**

- [x] Integrate Docker build and Compose validation into GitHub Actions.
- [x] Run automated tests against containerised services.
- [x] Publish test reports and execution artefacts.
- [x] Implement pipeline failure handling.
- [x] Run native and Docker Playwright jobs independently in parallel.
- [x] Validate both execution paths successfully.

**Remaining acceptance criteria**

- [ ] Configure consistent Docker image tagging.
- [ ] Explore publishing images to a container registry.
- [ ] Define image versioning and retention.
- [ ] Integrate deployment to Kubernetes.
- [ ] Validate deployment through automated smoke tests.
- [ ] Document the complete build, test and deployment pipeline.

**Definition of done:** GitHub Actions builds and validates the agreed application images, deploys a validated image to Kubernetes, and executes automated smoke tests against the deployment.

### US5.18 – Performance Testing with k6

**Priority:** High  
**Status:** Not started

**User story**

As a QA Automation Engineer, I want to perform automated load and performance testing against the Victora application so that I can evaluate application responsiveness, stability and scalability under different user loads.

**Acceptance criteria**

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

**Initial target journeys:** API authentication, CRM lead creation, Technology Review submission and discovery-call operations.

**Metrics:** average response time, P90, P95, P99, requests per second, failed request percentage and virtual-user concurrency.

**Definition of done:** Repeatable k6 scripts execute, baseline results and thresholds are recorded, and findings are documented. Use dedicated test data and avoid uncontrolled load against production services.

### US5.19 – Application Monitoring and Observability

**Priority:** High  
**Status:** Not started

**User story**

As a QA Automation Engineer, I want to monitor application performance and infrastructure metrics through Prometheus and Grafana so that I can identify performance degradation, resource constraints and potential application failures.

**Acceptance criteria**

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

**Suggested tools:** Prometheus for metrics collection, Grafana for dashboards, Node Exporter for host metrics, cAdvisor for container metrics, and k6 for load generation.

**Definition of done:** Prometheus collects relevant metrics, Grafana displays them in a working dashboard, and k6 test activity can be correlated with observed system behaviour.

### US5.20 – Jenkins CI/CD Pipeline Integration

**Priority:** Medium  
**Status:** Not started

**User story**

As a QA Automation Engineer, I want to configure a Jenkins pipeline to execute automated tests and build containerised applications so that I can demonstrate CI/CD automation using an additional industry-standard pipeline platform.

**Acceptance criteria**

- [ ] Install and configure Jenkins.
- [ ] Connect Jenkins to the Victora repository.
- [ ] Configure Git integration and secure credentials.
- [ ] Configure Docker integration.
- [ ] Create a Jenkins pipeline using a Jenkinsfile.
- [ ] Implement source checkout and dependency installation.
- [ ] Build the application and Docker images.
- [ ] Start application services.
- [ ] Execute Playwright and API tests.
- [ ] Execute selected k6 performance tests.
- [ ] Publish automated test reports.
- [ ] Configure pipeline failure handling.
- [ ] Configure pipeline stages and cleanup.
- [ ] Document Jenkins pipeline configuration and execution.

**Suggested stages:** checkout, install, build, Docker image build, application startup, Playwright tests, API tests, performance tests, report publication and cleanup.

**Definition of done:** Jenkins executes an automated pipeline against Victora, builds the environment, runs the agreed test suites and publishes reports.

**Scope clarification:** GitHub Actions remains the existing primary CI/CD platform. Jenkins is introduced as a complementary learning and demonstration platform, not as an unnecessary replacement.

## 4. Recommended implementation sequence

The implementation order follows dependencies rather than story numbering:

1. US5.14 – retain the completed Docker foundation.
2. US5.15 – implement BDD/Cucumber.
3. US5.18 – establish performance testing with k6.
4. US5.19 – add Prometheus and Grafana monitoring.
5. US5.20 – introduce Jenkins pipeline integration.
6. US5.16 – deploy and validate in Kubernetes.
7. US5.17 – complete image publishing and Kubernetes CI/CD deployment integration.

## 5. Proposed technical architecture

```text
                 VICTORA APPLICATION
                         |
          +--------------+--------------+
          |                             |
     React / Vite                 Django REST API
          |                             |
          +--------------+--------------+
                         |
                    PostgreSQL
                         |
                   Docker Compose
                         |
          +--------------+--------------+
          |              |              |
       Playwright       k6         Prometheus
          |              |              |
       Functional     Performance       |
        Testing        Testing          |
                         |              |
                         +------+-------+
                                |
                             Grafana
                                |
                         Monitoring
                         Dashboards

                  CI/CD AUTOMATION
                         |
             +-----------+-----------+
             |                       |
        GitHub Actions             Jenkins
             |                       |
             +-----------+-----------+
                         |
                    Docker Images
                         |
                 Container Registry
                         |
                    Kubernetes
                         |
               Automated Smoke Tests
```

## 6. Sprint deliverables

- BDD/Gherkin automation suite integrated with Playwright.
- k6 performance test suite and recorded baseline.
- Prometheus metrics collection and Grafana dashboard.
- Jenkins pipeline with automated test execution.
- Kubernetes manifests and working local deployment.
- Extended GitHub Actions build and deployment workflow.
- Automated smoke tests against the deployed environment.
- Updated technical documentation and execution evidence.

## 7. Sprint definition of done

- Acceptance criteria are met and supported by execution evidence.
- Existing Playwright UI and API regression tests continue to pass.
- BDD scenarios execute successfully.
- Performance tests produce repeatable results.
- Monitoring dashboards display relevant metrics.
- Jenkins executes the agreed pipeline stages.
- Victora deploys successfully into Kubernetes.
- Automated smoke tests pass against the Kubernetes deployment.
- CI/CD failures are reported clearly.
- Technical documentation is updated and committed.

## 8. Future enhancements – outside initial sprint scope

- Helm charts and advanced Kubernetes configuration.
- Horizontal Pod Autoscaling.
- Production Kubernetes deployment.
- OWASP ZAP security automation.
- OpenTelemetry distributed tracing.
- Advanced performance regression gates.
- Multi-environment deployment strategies.
- Blue-green and canary deployment strategies.

**Sprint vision:** Transform Victora from a containerised application with functional test automation into a demonstrable quality engineering platform covering functional automation, BDD, performance testing, observability, CI/CD and container orchestration.
