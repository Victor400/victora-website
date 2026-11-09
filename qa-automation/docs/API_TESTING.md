# Victora QA Automation — API Testing Guide

- **Project:** Victora Software Technology Ltd
- **Repository:** `victora-website`
- **Automation framework:** Playwright with TypeScript
- **API framework:** Django REST Framework

---

## 1. Introduction

This document explains the API testing approach used in the Victora QA Automation Framework.

API tests verify backend behaviour independently of the user interface. They validate endpoint availability, authentication, response structures, data validation, permissions and business rules.

The framework also combines UI and API testing to verify that frontend actions produce the expected backend results.

The API testing strategy focuses on:

- Verifying successful API requests.
- Validating HTTP response status codes.
- Checking response structures and returned data.
- Testing authenticated and anonymous access.
- Validating request payloads and business rules.
- Testing negative and invalid request scenarios.
- Checking search and filtering behaviour.
- Verifying discovery call booking and management functionality.
- Supporting end-to-end UI/API integration testing.

The objective is to provide repeatable evidence that the backend behaves correctly and that frontend integrations communicate with it as expected.

## 2. API Test Architecture

API tests use a centralised API client, reusable Playwright fixtures and shared test-data utilities.

The main components are:

| Component                              | Responsibility                                             |
| -------------------------------------- | ---------------------------------------------------------- |
| `api/apiClient.ts`                     | Centralised API request methods and endpoint configuration |
| `api/types.ts`                         | Shared TypeScript types                                    |
| `api/testData.ts`                      | Reusable API payloads and unique test identifiers          |
| `fixtures/fixtures.ts`                 | Standard, authenticated and anonymous API fixtures         |
| `helpers/api/apiAuthentication.ts`     | Reusable API authentication helper                         |
| `helpers/data/technologyReviewData.ts` | Technology Review integration test data                    |

This structure reduces duplicated request logic, separates authentication concerns and makes API tests easier to maintain.

### 2.1 API request flow

The API testing architecture follows this general flow:

1. A test requests the appropriate Playwright fixture.
2. The fixture provides an API client or request context.
3. The API client sends the request to the configured backend endpoint.
4. The backend processes the request.
5. The test validates the response status, structure and expected data.

For authenticated scenarios, the request uses an authenticated session. For anonymous scenarios, a separate request context is created without stored authentication state.

## 3. API Configuration

The API base URL is configured in:

```text
api/apiClient.ts
```

The API client uses the `API_BASE_URL` environment variable when supplied.

The default value is:

```text
http://127.0.0.1:8000/api
```

The API client configuration is:

```typescript
export const API_BASE_URL =
  process.env.API_BASE_URL || 'http://127.0.0.1:8000/api';
```

This allows the same API methods to be used across local and containerised environments by changing the environment configuration.

### 3.1 Environment variables

The main variables used by API testing are:

| Variable       | Purpose                             |
| -------------- | ----------------------------------- |
| `API_BASE_URL` | Backend API base URL                |
| `CRM_USERNAME` | Dedicated CRM test account username |
| `CRM_PASSWORD` | Dedicated CRM test account password |

The frontend base URL is separately configured through `BASE_URL` in the Playwright configuration.

### 3.2 Local configuration

Create or update:

```text
qa-automation/.env
```

Example:

```dotenv
CRM_USERNAME=your_test_username
CRM_PASSWORD=your_test_password
BASE_URL=http://127.0.0.1:5173
API_BASE_URL=http://127.0.0.1:8000/api
PLAYWRIGHT_WORKERS=1
```

Replace the example credentials with a dedicated local CRM test account.

### 3.3 Docker configuration

The containerised environment uses the internal frontend service as the API entry point:

```text
BASE_URL=http://frontend
API_BASE_URL=http://frontend/api
```

These addresses are intended for communication between Docker containers. They are different from the local Windows development URLs.

### 3.4 Security requirements

- Never commit `.env` files.
- Never include real credentials in documentation.
- Never expose passwords or authentication tokens in test output.
- Use dedicated test accounts.
- Store CI credentials in GitHub Actions secrets.
- Keep generated authentication state out of version control.
- Do not use production credentials or customer data for automated testing.

## 4. Centralised API Client

The central API client is maintained in:

```text
api/apiClient.ts
```

It provides reusable methods for interacting with the backend.

### 4.1 Available API methods

| Method                                       | Purpose                                            |
| -------------------------------------------- | -------------------------------------------------- |
| `createLead(payload)`                        | Creates a CRM lead                                 |
| `getLeadDetail(id)`                          | Retrieves a CRM lead by ID                         |
| `getLeadList(params)`                        | Retrieves CRM leads with optional query parameters |
| `getOpportunityForecast()`                   | Retrieves opportunity forecast data                |
| `getDiscoveryCalls()`                        | Retrieves discovery calls                          |
| `getDiscoveryCallAvailability()`             | Retrieves discovery call availability              |
| `createDiscoveryCall(payload)`               | Creates a discovery call booking                   |
| `updateDiscoveryCallStatus(id, status)`      | Updates discovery call status                      |
| `updateDiscoveryCallManagement(id, payload)` | Updates discovery call management information      |

### 4.2 Request configuration

The API client uses Playwright's `APIRequestContext` to send HTTP requests.

The methods centralise:

- Endpoint paths.
- HTTP methods.
- Request payloads.
- Query parameters.
- JSON request headers.
- Response handling through Playwright.

For example, the lead-list method supports query parameters:

```typescript
async getLeadList(params: Record<string, string> = {}) {
  return request.get(`${API_BASE_URL}/crm/leads/`, {
    params,
    headers: {
      Accept: 'application/json',
    },
  });
}
```

This allows individual tests to focus on the expected API behaviour rather than repeatedly constructing request URLs.

## 5. API Authentication

API authentication is handled by:

```text
helpers/api/apiAuthentication.ts
```

The reusable helper is:

```typescript
authenticateApiRequest(request, credentials);
```

It performs the following sequence:

1. Requests a CSRF token from `/api/auth/csrf/`.
2. Checks that the CSRF endpoint returns HTTP 200.
3. Extracts and validates the returned CSRF token.
4. Sends the CRM login request to `/api/auth/login/`.
5. Includes the credentials and CSRF token in the request.
6. Checks that the login response returns HTTP 200.
7. Confirms that the response indicates successful authentication.
8. Returns the CSRF token to the calling test.

The helper uses the supplied Playwright request context, allowing the authenticated session to be retained for subsequent requests made through that context.

### 5.1 Authentication coverage

The API authentication tests are located in:

```text
tests/4-api-coverage/authentication/api-authentication.spec.ts
```

The current tests verify:

- Unauthenticated access to the current-user authentication endpoint is rejected.
- Authenticated access returns the current user successfully.
- The authenticated response contains the expected user information.
- The returned user ID is numeric.
- The username matches the supplied CRM test account.
- User email and privilege fields are present with the expected types.

The tests accept HTTP 401 or 403 for the unauthenticated current-user request, reflecting the supported authentication failure responses.

## 6. API Fixtures

Reusable API fixtures are maintained in:

```text
fixtures/fixtures.ts
```

The framework extends Playwright's base test object with four API-related fixtures.

| Fixture            | Purpose                                                |
| ------------------ | ------------------------------------------------------ |
| `api`              | Standard API client using Playwright's request fixture |
| `authenticatedApi` | API client using the authenticated browser session     |
| `anonymousRequest` | Creates a fresh anonymous request context              |
| `anonymousApi`     | API client using the anonymous request context         |

### 6.1 Standard API fixture

The `api` fixture creates an API client using Playwright's standard request fixture.

It is suitable for requests that do not require the authenticated browser session.

### 6.2 Authenticated API fixture

The `authenticatedApi` fixture creates an API client using:

```typescript
page.request;
```

This uses the authenticated browser context and its session cookies.

It allows tests to validate protected backend endpoints using the same authenticated session as the browser.

### 6.3 Anonymous request fixture

The `anonymousRequest` fixture creates a fresh Playwright request context with an empty storage state:

```typescript
storageState: { cookies: [], origins: [] }
```

The context is disposed of after the test finishes.

This helps ensure that anonymous requests do not accidentally reuse an authenticated session.

### 6.4 Anonymous API fixture

The `anonymousApi` fixture creates the central API client using the anonymous request context.

This allows protected endpoints and public endpoints to be tested without CRM authentication.

## 7. API Test Organisation

API tests are organised under:

```text
tests/4-api-coverage/
```

The test structure separates authentication, GET, POST, negative and validation scenarios.

### 7.1 Authentication tests

Location:

```text
tests/4-api-coverage/authentication/
```

Coverage includes:

- Rejection of unauthenticated current-user requests.
- Successful authenticated current-user requests.
- Validation of returned user information.

### 7.2 GET endpoint tests

Location:

```text
tests/4-api-coverage/get/
```

Coverage includes:

- Discovery call retrieval.
- Discovery call availability.
- Lead detail retrieval.
- Missing lead handling.
- CRM lead listing.
- Lead search.
- Case-insensitive search.
- Lead filtering.
- Combined search and filtering.
- Opportunity forecast retrieval.

### 7.3 POST endpoint tests

Location:

```text
tests/4-api-coverage/post/
```

Coverage includes:

- Successful CRM lead creation.
- Successful public discovery call booking.
- Response structure validation.
- Required booking information.
- Rejection of anonymous booking requests that attempt to associate an existing CRM lead.

### 7.4 Negative API tests

Location:

```text
tests/4-api-coverage/negative/
```

Negative tests verify that the backend rejects invalid or unauthorised requests.

Examples include:

- Anonymous access to protected discovery call endpoints.
- Invalid discovery call booking requests.
- Missing or invalid lead information.
- Attempts to associate anonymous bookings with existing CRM leads.

### 7.5 Validation API tests

Location:

```text
tests/4-api-coverage/validation/
```

Validation tests cover:

- Missing required fields.
- Invalid email addresses.
- Invalid service choices.
- Invalid meeting types.
- Invalid booking durations.
- Invalid discovery call outcomes.
- Invalid next-stage values.
- Malformed follow-up dates.
- Partial management updates preserving existing values.

## 8. CRM Lead API Coverage

CRM lead API testing validates the backend operations used to create, retrieve, search and filter lead records.

### 8.1 Lead creation

The lead creation endpoint is tested for:

- Successful creation using a valid payload.
- Successful response status.
- Expected response structure.
- Returned lead information.

The reusable method is:

```typescript
createLead(payload);
```

### 8.2 Lead detail retrieval

The lead detail endpoint is tested for:

- Retrieving an existing lead.
- Validating returned lead information.
- Handling a lead that cannot be found.

### 8.3 Lead listing and search

The CRM lead-list endpoint is tested for:

- Successful retrieval of the lead list.
- Expected response structure.
- Presence of newly created test records.
- Search by lead name.
- Search by email address.
- Search by company.
- Case-insensitive search.
- Filtering by lead status.
- Filtering by lead category.
- Filtering by lead temperature.
- Combining search and multiple filters.

### 8.4 Lead scoring and classification

The lead-list tests also verify the returned classification fields.

Examples include:

- Cold leads.
- Warm leads.
- Hot leads.
- Low-priority classification.
- Medium-priority classification.
- Qualified-opportunity classification.

The tests validate the returned classification values rather than relying only on the HTTP response status.

## 9. Discovery Call API Coverage

Discovery call functionality has dedicated API coverage because it includes public booking, protected CRM operations and management updates.

The framework tests:

- Retrieving discovery calls.
- Retrieving availability.
- Creating public discovery call bookings.
- Validating successful booking responses.
- Rejecting invalid booking data.
- Protecting CRM discovery call listing.
- Updating discovery call status.
- Rejecting unauthorised status updates.
- Updating discovery call management information.
- Rejecting invalid management values.
- Preserving existing fields during partial updates.

### 9.1 Discovery call status values

The supported TypeScript status type is defined in:

```text
api/types.ts
```

```typescript
export type DiscoveryCallStatus =
  | 'scheduled'
  | 'completed'
  | 'cancelled'
  | 'no_show';
```

This type is used by the API client when updating discovery call status.

### 9.2 Management validation

Management validation includes fields such as:

- `call_outcome`
- `summary`
- `follow_up_required`
- `follow_up_date`
- `follow_up_notes`
- `next_stage`

The tests verify that invalid values are rejected and that a partial update to one management field does not unintentionally overwrite other existing management information.

### 9.3 Anonymous booking security

Public users can submit discovery call bookings without CRM authentication.

However, anonymous requests must not be allowed to associate a booking with an existing CRM lead through a supplied lead ID.

The API tests verify that such an attempt is rejected with HTTP 403 and that the response does not return successful booking data.

This provides an explicit security check around the relationship between public booking functionality and protected CRM records.

## 10. Test Data Management

Reusable API test data is maintained in:

```text
api/testData.ts
```

The framework provides the following utilities:

| Function                           | Purpose                                                 |
| ---------------------------------- | ------------------------------------------------------- |
| `uniqueTestId(prefix)`             | Generates a unique test identifier using `randomUUID()` |
| `uniqueEmail(prefix)`              | Generates a unique test email address                   |
| `validLeadPayload()`               | Generates a valid lead payload                          |
| `validDiscoveryCallPayload(email)` | Generates a valid discovery call booking payload        |

### 10.1 Unique test data

Unique identifiers reduce collisions between test records and help keep test scenarios independent.

For example:

```typescript
export function uniqueEmail(prefix = 'api-test'): string {
  return `${prefix}-${randomUUID()}@example.com`;
}
```

This allows multiple test executions to create separate records without depending on fixed email addresses.

### 10.2 Technology Review test data

Technology Review integration data is maintained in:

```text
helpers/data/technologyReviewData.ts
```

It includes:

- `validTechnologyReviewFormData`
- `createTechnologyReviewLeadData()`

The latter generates unique lead details for UI/API integration testing.

Keeping this data separate from the API payload utilities helps maintain clear ownership of the frontend integration test data.

## 11. UI and API Integration Testing

UI/API integration tests are located under:

```text
tests/2-ui-api-integration/technology-review/
```

The Technology Review end-to-end test verifies that the frontend and backend work together correctly.

The test follows this sequence:

1. A user completes the Technology Review form.
2. The frontend validates the submitted information.
3. The frontend submits the form.
4. The backend processes the request.
5. A lead record is created.
6. The test independently retrieves and verifies the resulting lead through the API.

The independent API verification is important because a successful UI message alone does not prove that the backend persisted the expected data.

This test therefore provides evidence of frontend-to-backend integration and data persistence.

## 12. Current API Test Inventory

The current API test suite contains 33 test declarations across 13 API test files.

| Test area            | Test declarations |
| -------------------- | ----------------: |
| Authentication       |                 2 |
| GET endpoints        |                12 |
| POST endpoints       |                 3 |
| Negative scenarios   |                 3 |
| Validation scenarios |                13 |
| **Total**            |            **33** |

These figures represent test declarations in the API test files, not a measured source-code coverage percentage.

The Playwright configuration includes Chromium, Firefox and WebKit projects. API test files are included in those projects unless explicitly filtered, so the same API test declarations may execute in each project.

Consequently, browser-project execution counts should not be interpreted as unique API scenarios.

For the wider test inventory and browser-project distribution, see:

```text
TEST_COVERAGE.md
```

## 13. Running API Tests

Run the following commands from:

```text
qa-automation/
```

The backend and required application services must be available. Tests requiring CRM authentication also need valid credentials.

### 13.1 Run all API tests

```powershell
npx playwright test tests/4-api-coverage --workers=1
```

### 13.2 Run authentication API tests

```powershell
npx playwright test tests/4-api-coverage/authentication --workers=1
```

### 13.3 Run GET endpoint tests

```powershell
npx playwright test tests/4-api-coverage/get --workers=1
```

### 13.4 Run POST endpoint tests

```powershell
npx playwright test tests/4-api-coverage/post --workers=1
```

### 13.5 Run negative tests

```powershell
npx playwright test tests/4-api-coverage/negative --workers=1
```

### 13.6 Run validation tests

```powershell
npx playwright test tests/4-api-coverage/validation --workers=1
```

### 13.7 Run a specific API test file

For example:

```powershell
npx playwright test tests/4-api-coverage/get/lead-list.get.api.spec.ts --workers=1
```

This is useful when investigating a particular endpoint or validating a recent backend change.

### 13.8 Run API tests through the npm script

The automation package also provides:

```powershell
npm run test:api
```

This runs the API test directory using the configured Playwright projects.

## 14. Django Backend Testing

The Django backend has its own test suite, providing another level of verification outside Playwright API tests.

For example, the lead application tests can be executed from the `qa-automation` directory using:

```powershell
python ..\victora-backend\manage.py test leads.tests --verbosity=2
```

The current `leads.tests` module includes backend tests covering:

- CRM lead search.
- Search by name, email and company.
- Case-insensitive search.
- Filtering by status.
- Filtering by lead category.
- Filtering by lead temperature.
- Combining search and filters.
- Empty search behaviour.
- Discovery call customer confirmation email handling.
- Internal discovery call notification email handling.
- Email failure handling and logging.

The Django test runner provides backend-level verification using Django's testing framework and test database.

These tests complement, rather than replace, the Playwright API tests.

## 15. API Testing Best Practices

The framework follows these principles:

### 15.1 Reusable request logic

- Use the central API client rather than duplicating endpoint paths.
- Keep request configuration consistent.
- Reuse shared fixtures and test utilities.

### 15.2 Authentication and permissions

- Separate authenticated and anonymous request scenarios.
- Verify access to protected endpoints.
- Test public endpoints independently.
- Validate unauthorised access responses.
- Avoid sharing authenticated state with anonymous tests.

### 15.3 Response validation

- Verify HTTP response status codes.
- Validate response structures.
- Check important returned fields.
- Validate data types.
- Verify returned records against the expected test data.

### 15.4 Positive and negative testing

- Test successful requests.
- Test invalid payloads.
- Test missing required fields.
- Test unauthorised requests.
- Validate business-rule enforcement.
- Confirm that rejected requests do not return unintended successful data.

### 15.5 Test data independence

- Generate unique test identifiers.
- Avoid relying on fixed records.
- Create test data within the relevant test scenario where appropriate.
- Avoid dependencies on execution order.
- Use dedicated test accounts.

### 15.6 Maintainability

- Keep API methods centralised.
- Use shared TypeScript types where appropriate.
- Keep test descriptions clear.
- Organise tests by endpoint and test purpose.
- Review existing coverage before introducing duplicate tests.

## 16. API Testing in Docker and CI

The API tests can execute through both the local environment and the containerised GitHub Actions workflow.

### 16.1 Docker execution

In Docker, the API client uses the configured internal service address:

```text
http://frontend/api
```

The frontend container proxies API requests to the Django backend container.

The QA container executes the Playwright tests against the containerised application.

This allows the API tests to validate the application in a containerised environment using the same API client and test specifications.

### 16.2 GitHub Actions execution

The API tests are included in the Playwright workflow:

```text
.github/workflows/playwright.yml
```

The workflow provides:

- CRM credentials through GitHub Actions secrets.
- Backend application setup.
- Database migration.
- Dedicated test-user creation.
- Application startup.
- API and browser test execution.
- Report and test-result artefact collection.

The native and Docker Playwright jobs execute as separate CI jobs after workflow validation.

For further details, see:

```text
CI_CD.md
```

## 17. Reporting and Failure Investigation

API test results are included in the Playwright HTML report.

The report is generated in:

```text
playwright-report/
```

Open the report using:

```powershell
npm run report
```

Test output and diagnostic files are stored in:

```text
test-results/
```

When an API test fails, investigate:

1. The endpoint and HTTP method.
2. The request payload and query parameters.
3. The response status code.
4. The response body.
5. Authentication and permission requirements.
6. Backend application logs.
7. Database state and test-data setup.

Avoid printing passwords, authentication tokens or other sensitive information during investigation.

For browser-related integration failures, review the available Playwright screenshots, traces and videos as well.

For report and artefact instructions, see:

```text
TEST_REPORTS.md
```

## 18. Future API Testing Improvements

The current framework provides reusable API methods, authentication fixtures, positive and negative scenarios, validation coverage and UI/API integration testing.

Potential future improvements include:

- Additional endpoint coverage as backend functionality expands.
- More detailed response-schema validation.
- Expanded role-based permission testing.
- Additional boundary-value and malformed-payload scenarios.
- Broader API security testing.
- Improved test-data cleanup and isolation.
- API performance and response-time checks.
- Contract testing between frontend consumers and backend responses.
- Further integration of API quality checks into CI.

These are potential future enhancements and should not be interpreted as functionality already implemented.

## 19. Related Documentation

| Document                    | Purpose                                                               |
| --------------------------- | --------------------------------------------------------------------- |
| `API_TESTING.md`            | API test architecture, authentication, fixtures and endpoint coverage |
| `TEST_COVERAGE.md`          | Test inventory, functional coverage and browser-project distribution  |
| `TEST_EXECUTION.md`         | Local, Docker and CI execution instructions                           |
| `TEST_REPORTS.md`           | Report generation and diagnostic artefacts                            |
| `CI_CD.md`                  | Docker and GitHub Actions configuration                               |
| `FRAMEWORK_ARCHITECTURE.md` | Framework structure and design                                        |

---

- **Document:** API Testing Guide
- **Project:** Victora Software Technology Ltd
- **Repository:** `victora-website`
- **Automation framework:** Playwright with TypeScript
