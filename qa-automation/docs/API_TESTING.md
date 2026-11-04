# Victora QA Automation — API Testing Guide

**Project:** Victora Software Technology Ltd  
**Repository:** `victora-website`  
**Automation framework:** Playwright with TypeScript  
**API framework:** Django REST Framework

---

## 1. Introduction

This document explains the API testing approach used in the Victora QA Automation Framework.

API tests verify backend behaviour independently of the user interface. They check endpoint availability, authentication, response structures, data validation, permissions and business rules.

The framework also combines UI and API testing to verify that frontend actions produce the expected backend results.

## 2. API Test Architecture

API tests use a central API client and reusable Playwright fixtures.

The main components are:

- `api/apiClient.ts` — centralised API request methods.
- `api/types.ts` — shared TypeScript types.
- `api/testData.ts` — reusable test data and unique test identifiers.
- `fixtures/fixtures.ts` — standard, authenticated and anonymous API fixtures.
- `helpers/api/apiAuthentication.ts` — reusable API authentication helper.

This structure reduces duplicated request logic and makes tests easier to maintain.

## 3. API Configuration

The API base URL is configured in:

`api/apiClient.ts`

The default value is:

`http://127.0.0.1:8000/api`

The framework also supports an optional `API_BASE_URL` environment variable.

The CRM test account credentials are supplied through environment variables:

- `CRM_USERNAME`
- `CRM_PASSWORD`

Keep credentials in the local environment configuration or CI secrets. Never commit passwords, tokens or other sensitive credentials to source control.

## 4. API Client

The API client provides reusable methods for interacting with backend endpoints.

Current methods include:

| Method                                       | Purpose                                            |
| -------------------------------------------- | -------------------------------------------------- |
| `createLead(payload)`                        | Creates a CRM lead                                 |
| `getLeadDetail(id)`                          | Retrieves a lead by ID                             |
| `getLeadList(params)`                        | Retrieves CRM leads with optional query parameters |
| `getOpportunityForecast()`                   | Retrieves opportunity forecast data                |
| `getDiscoveryCalls()`                        | Retrieves discovery calls                          |
| `getDiscoveryCallAvailability()`             | Retrieves discovery call availability              |
| `createDiscoveryCall(payload)`               | Creates a discovery call booking                   |
| `updateDiscoveryCallStatus(id, status)`      | Updates discovery call status                      |
| `updateDiscoveryCallManagement(id, payload)` | Updates discovery call management information      |

The client centralises endpoint paths and request configuration so individual tests can focus on expected behaviour.

## 5. API Authentication

Authentication is handled by:

`helpers/api/apiAuthentication.ts`

The `authenticateApiRequest()` helper performs the following sequence:

1. Requests a CSRF token from `/api/auth/csrf/`.
2. Checks that the CSRF endpoint returns a successful response.
3. Extracts the CSRF token.
4. Sends the CRM login request to `/api/auth/login/`.
5. Includes the credentials and CSRF token in the request.
6. Checks the login response and confirms successful authentication.

This avoids repeating the authentication sequence across API tests.

### Authentication coverage

The API authentication tests verify:

- Unauthenticated access to protected authentication endpoints is rejected.
- Authenticated access returns the current user successfully.

## 6. API Fixtures

The framework provides reusable fixtures in:

`fixtures/fixtures.ts`

| Fixture            | Purpose                                                |
| ------------------ | ------------------------------------------------------ |
| `api`              | Standard API client using Playwright's request fixture |
| `authenticatedApi` | API client using the authenticated browser session     |
| `anonymousRequest` | Creates a fresh anonymous request context              |
| `anonymousApi`     | API client using the anonymous request context         |

The anonymous request context uses an empty storage state and is disposed of after use.

This allows the same endpoint to be tested under authenticated and unauthenticated conditions.

## 7. API Test Categories

API tests are organised under:

`tests/4-api-coverage/`

### 7.1 Authentication

Location:

`tests/4-api-coverage/authentication/`

Tests verify protected authentication endpoints and authenticated user access.

### 7.2 GET requests

Location:

`tests/4-api-coverage/get/`

Coverage includes:

- Discovery call retrieval.
- Discovery call availability.
- Lead detail retrieval.
- Missing lead handling.
- CRM lead listing.
- Lead search.
- Lead filtering.
- Opportunity forecast retrieval.

### 7.3 POST requests

Location:

`tests/4-api-coverage/post/`

Coverage includes:

- Successful CRM lead creation.
- Successful public discovery call booking.
- Validation of required fields.
- Rejection of invalid CRM lead associations for anonymous booking requests.

### 7.4 Negative testing

Location:

`tests/4-api-coverage/negative/`

Negative tests verify that the backend rejects invalid or unauthorised requests.

Examples include:

- Anonymous access to protected discovery call endpoints.
- Invalid discovery call booking requests.
- Missing or invalid lead information.
- Attempts to associate anonymous bookings with existing CRM leads.

### 7.5 Validation testing

Location:

`tests/4-api-coverage/validation/`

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

## 8. Discovery Call API Coverage

Discovery call functionality has dedicated API coverage.

The framework tests:

- Retrieving discovery calls.
- Retrieving availability.
- Creating public bookings.
- Rejecting invalid booking data.
- Protecting CRM discovery call listing.
- Updating discovery call status.
- Rejecting anonymous status updates.
- Updating management information.
- Preserving existing fields during partial updates.

The supported discovery call status values are:

- `scheduled`
- `completed`
- `cancelled`
- `no_show`

The corresponding TypeScript type is defined in:

`api/types.ts`

## 9. Test Data Management

Reusable test data is maintained in:

`api/testData.ts`

The framework provides:

- `validLeadPayload()` — generates a valid lead payload.
- `uniqueTestId()` — generates unique identifiers using `randomUUID()`.
- `uniqueEmail()` — generates unique test email addresses.
- `validDiscoveryCallPayload(email)` — generates a valid discovery call booking payload.

Unique identifiers reduce collisions between test records and help tests remain independent.

The framework also contains reusable technology review test data in:

`helpers/data/technologyReviewData.ts`

## 10. UI and API Integration Testing

UI/API integration tests are located under:

`tests/2-ui-api-integration/technology-review/`

The Technology Review end-to-end test verifies that:

1. A user completes the Technology Review form.
2. The frontend submits the form.
3. The backend processes the submission.
4. The resulting lead is created.
5. The test independently verifies the lead through the API.

This provides evidence that the frontend and backend work together correctly rather than relying only on a successful UI submission.

## 11. Running API Tests

Run the commands from the `qa-automation` directory.

Run all API coverage tests:

```powershell
npx playwright test tests/4-api-coverage --workers=1
```

Run authentication API tests:

```powershell
npx playwright test tests/4-api-coverage/authentication --workers=1
```

Run GET endpoint tests:

```powershell
npx playwright test tests/4-api-coverage/get --workers=1
```

Run POST endpoint tests:

```powershell
npx playwright test tests/4-api-coverage/post --workers=1
```

Run negative tests:

```powershell
npx playwright test tests/4-api-coverage/negative --workers=1
```

Run validation tests:

```powershell
npx playwright test tests/4-api-coverage/validation --workers=1
```

## 12. Backend Testing

The Django backend also has its own test suite.

From the `qa-automation` directory, the lead backend tests can be executed with:

```powershell
python ..\victora-backend\manage.py test leads.tests --verbosity=2
```

This provides an additional level of backend verification outside the Playwright API tests.

## 13. API Testing Best Practices

The framework follows these principles:

- Reuse centralised API methods rather than duplicating endpoint logic.
- Separate authenticated and anonymous request scenarios.
- Verify HTTP response status codes.
- Validate response structures and important data fields.
- Test both successful and unsuccessful requests
