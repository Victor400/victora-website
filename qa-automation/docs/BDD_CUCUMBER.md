# US5.15 â€“ BDD / Cucumber Automation

**Priority:** High
**Status:** Implemented
**Implementation result:** 19 scenarios and 148 steps passed

---

## 1. User Story

As a QA Engineer, I want automated tests expressed using Gherkin and Cucumber so that business-readable scenarios can be understood by both technical and non-technical stakeholders.

## 2. Implementation Overview

Cucumber has been integrated into the existing Playwright TypeScript automation project as a separate BDD execution path.

The implementation reuses established framework components rather than introducing a completely independent automation framework.

The BDD implementation reuses:

- Playwright browser automation.
- The existing Technology Review page object.
- TypeScript test data structures.
- Environment configuration.
- Shared API client functionality.
- Existing frontend and backend test infrastructure.

The implementation introduces:

- **Cucumber.js** for Gherkin scenario execution.
- **TypeScript step definitions** for reusable test behaviour.
- **Custom Cucumber World** for scenario-level state management.
- **Cucumber hooks** for browser setup, teardown and failure screenshots.
- **Real browser submissions** against the running application.
- **Backend API verification** to confirm submitted information and lead persistence.

This approach allows business-readable acceptance scenarios to use the same underlying automation capabilities as the existing Playwright framework.

## 3. Implementation Structure

The BDD implementation is organised as follows:

| File                                                   | Responsibility                                    |
| ------------------------------------------------------ | ------------------------------------------------- |
| `cucumber.cjs`                                         | Cucumber configuration and execution settings     |
| `features/technology-review/technology-review.feature` | Gherkin feature and scenarios                     |
| `step-definitions/technology-review.steps.ts`          | TypeScript step definitions                       |
| `support/hooks.ts`                                     | Browser lifecycle and failure screenshot handling |
| `support/world.ts`                                     | Shared scenario context                           |
| `helpers/data/technologyReviewBddData.ts`              | Reusable BDD test data                            |

Existing framework components reused by the implementation:

- `pages/TechnologyReviewPage.ts`
- `api/apiClient.ts`

The Cucumber execution path is configured independently from the existing Playwright test runner while sharing the same project dependencies and automation infrastructure.

## 4. Acceptance Criteria

| Acceptance criterion                                                 | Status      |
| -------------------------------------------------------------------- | ----------- |
| Configure Cucumber with the existing Playwright TypeScript framework | Complete    |
| Create Gherkin feature files                                         | Complete    |
| Define business-readable scenarios                                   | Complete    |
| Implement reusable step definitions                                  | Complete    |
| Automate positive scenarios                                          | Complete    |
| Automate negative scenarios                                          | Complete    |
| Cover required-field validation                                      | Complete    |
| Cover malformed email addresses                                      | Complete    |
| Cover invalid website URLs                                           | Complete    |
| Verify optional company and website fields                           | Complete    |
| Verify successful lead creation and backend persistence              | Complete    |
| Verify submitted customer and dropdown information                   | Complete    |
| Configure execution output and failure screenshot attachments        | Complete    |
| Execute the full Cucumber suite successfully                         | Complete    |
| Integrate Cucumber execution with the existing test environment      | Complete    |
| Execute BDD tests in Docker                                          | Complete    |
| Integrate BDD execution into GitHub Actions                          | Complete    |
| Document BDD configuration and execution commands                    | Complete    |
| Add a dedicated HTML or JSON Cucumber report                         | Outstanding |

## 5. Implemented Feature Coverage

**Feature:** Technology Review
**Feature file:** `features/technology-review/technology-review.feature`

The feature contains 19 scenarios covering the Technology Review submission workflow.

Coverage includes:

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

Scenario Outlines are used where appropriate to test multiple invalid input examples without unnecessarily duplicating step definitions.

The scenarios validate both the visible frontend behaviour and the resulting backend data where applicable.

## 6. Test Execution and Validation Evidence

### 6.1 Cucumber / BDD Results

| Validation               | Result                                        |
| ------------------------ | --------------------------------------------- |
| TypeScript compilation   | Passed                                        |
| Cucumber dry-run         | 19 scenarios recognised; 148 steps recognised |
| Full BDD execution       | 19 scenarios passed                           |
| Full BDD steps           | 148 steps passed                              |
| Local execution          | Passed                                        |
| Docker execution         | Passed                                        |
| GitHub Actions execution | Passed                                        |

The full Cucumber suite has been executed successfully in the local environment and inside Docker.

The GitHub Actions workflow has also been executed successfully, validating both the native and containerised test pipelines.

### 6.2 Existing Playwright Regression Coverage

The existing Playwright automation remained operational following the introduction of Cucumber.

| Test suite         |    Result |
| ------------------ | --------: |
| UI/API integration | 19 passed |
| Regression suite   | 22 passed |

The integration suite executed across Chromium, Firefox and WebKit.

These are separate Playwright test results and should not be combined with the 19 Cucumber scenarios.

### 6.3 Docker Validation

Cucumber execution was verified using the existing Docker Compose test environment.

The BDD suite executes inside the QA container using the application's Docker network configuration.

Command executed:

```powershell
docker compose --env-file .env.docker -f docker-compose.yml --profile test run --build --rm qa npm run test:bdd
```

**Verified result:**

- 19 Cucumber scenarios passed.
- 148 Cucumber steps passed.
- Browser automation completed inside the container.
- The existing Docker-based QA environment remained operational.

### 6.4 GitHub Actions Validation

Cucumber was integrated into the existing GitHub Actions QA workflow.

The workflow executes both Playwright and Cucumber testing through two execution paths:

1. Native CI execution.
2. Docker-based CI execution.

Both paths completed successfully.

This validates that the BDD implementation is not limited to local development and can execute within the automated CI environment.

## 7. Execution Commands

Run commands from the `qa-automation` directory unless otherwise stated.

### 7.1 TypeScript Compilation

```powershell
npx tsc --noEmit
```

Checks TypeScript types without generating compiled output.

### 7.2 Cucumber Dry-Run

```powershell
npm run test:bdd -- --dry-run
```

Checks feature discovery and step-definition matching without executing the browser scenarios.

Expected discovery:

- 19 scenarios.
- 148 steps.

### 7.3 Execute Validation Scenarios

```powershell
npm run test:bdd -- --tags "@validation"
```

Executes scenarios tagged with `@validation`. The tag must be present on the relevant feature or scenarios.

### 7.4 Execute All BDD Scenarios

```powershell
npm run test:bdd
```

Executes the complete Technology Review BDD feature.

### 7.5 Execute Playwright Integration Tests

```powershell
npm run test:integration
```

Executes the existing UI/API integration suite.

### 7.6 Execute Playwright Regression Tests

```powershell
npm run test:regression
```

Executes the existing regression suite.

### 7.7 Execute BDD Tests in Docker

Run from the repository root:

```powershell
docker compose --env-file .env.docker -f docker-compose.yml --profile test run --build --rm qa npm run test:bdd
```

## 8. Reporting and Diagnostics

Cucumber currently uses the terminal progress formatter to display scenario execution results.

The implementation also includes failure diagnostics through Cucumber hooks:

- Browser setup and teardown are managed at scenario level.
- Screenshots are captured when a scenario fails.
- Failure screenshots are attached to the relevant Cucumber scenario output.

The existing Playwright HTML report remains available for Playwright executions.

A dedicated Cucumber HTML or JSON report has not yet been implemented.

**Outstanding improvement:** Introduce a dedicated Cucumber reporting configuration to support structured execution results and more convenient historical reporting.

## 9. Definition of Done

The US5.15 implementation is considered complete for the agreed BDD automation scope.

The completed implementation provides:

- Cucumber execution through the existing Playwright TypeScript environment.
- Business-readable Gherkin feature scenarios.
- Reusable TypeScript step definitions.
- Positive and negative Technology Review testing.
- Browser-native validation checks.
- Verification of successful frontend submissions against backend API data.
- Scenario-level browser lifecycle management.
- Failure screenshot attachments.
- Successful local execution.
- Successful Docker execution.
- Successful native and containerised GitHub Actions execution.
- Documentation of the BDD implementation and execution commands.

The existing Playwright integration and regression suites remained operational after introducing the separate Cucumber execution path.

A dedicated Cucumber HTML or JSON reporting configuration remains outstanding and is recorded as a future improvement.

---

**User Story:** US5.15 â€“ BDD / Cucumber Automation
**Project:** Victora Software Technology Ltd
**Repository:** `victora-website`
**Framework:** Playwright, TypeScript and Cucumber.js
**Status:** Implemented â€“ reporting enhancement outstanding
