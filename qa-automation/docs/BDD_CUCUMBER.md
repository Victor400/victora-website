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
