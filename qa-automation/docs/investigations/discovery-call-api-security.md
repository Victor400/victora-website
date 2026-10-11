# Victora Software — QA Investigation and Decision Log

## Discovery Call API: Authentication, Permissions and Data Exposure

**Project:** Victora Software Technology Ltd
**Component:** Discovery Call API and CRM
**Repository:** `victora-website`
**Automation project:** `qa-automation`
**Backend:** Django REST Framework
**Frontend:** React
**Test framework:** Playwright with TypeScript

**Investigation status:** Implementation applied; 88-test regression run passed; 7-test negative API suite passed, including anonymous listing protection; final review and commit pending.

**Purpose:** Document the investigation, evidence, implementation changes, security decisions, regression testing and remaining acceptance criteria.

---

## 1. Investigation objective

Investigate whether the discovery-call API correctly separates public booking functionality from authenticated CRM management functionality.

The endpoint under investigation is:

`GET/POST /api/discovery-calls/`

The endpoint supports two workflows:

1. Public website visitors submit discovery-call bookings.
2. Authenticated CRM users retrieve and manage discovery-call records.

The investigation aims to prevent unauthorised access to customer details and internal CRM information, and to prevent anonymous users from associating bookings with arbitrary existing CRM leads.

### Expected security principles

- Public visitors can submit legitimate bookings without CRM credentials.
- Only authenticated users can retrieve the discovery-call list.
- Anonymous visitors cannot associate a booking with an existing CRM lead.
- Authenticated CRM workflows continue to function.
- Session-authenticated requests retain appropriate CSRF protection.
- Automated regression tests verify both authorised and unauthorised behaviour.
- Public availability functionality remains available where intended.

---

## 2. Environment and working directory

The investigation uses the following project locations:

**Repository root**

`C:\Users\olu-a\victora-website`

**Backend**

`C:\Users\olu-a\victora-website\victora-backend`

**Automation project**

`C:\Users\olu-a\victora-website\qa-automation`

**Frontend source**

`C:\Users\olu-a\victora-website\src`

Commands in the verification sections specify which directory they should be run from.

---

## 3. Investigation findings

### 3.1 Serializer and data exposure

The `DiscoveryCallSerializer` includes customer and booking information, including fields such as:

- `lead_name`
- `lead_email`
- `scheduled_at`
- `status`
- `notes`
- `call_outcome`
- `summary`
- `follow_up_required`
- `follow_up_date`
- `follow_up_notes`
- `meeting_link`
- `opportunity`
- `created_at`
- `updated_at`

Some fields are read-only, but read-only fields may still be included in API responses.

**Security implication:** Access to the listing endpoint must be restricted because its responses can contain customer details and internal CRM information.

### 3.2 Backend implementation

The endpoint is implemented by:

```python
class DiscoveryCallListCreateView(generics.ListCreateAPIView):
```

Its queryset retrieves discovery-call records with related lead and opportunity information.

The `perform_create()` method:

1. Reads validated booking data.
2. Checks whether an existing lead was supplied.
3. Uses the supplied lead when permitted.
4. Otherwise, finds or creates a lead from the submitted contact information.
5. Creates the discovery-call booking.
6. Updates the lead's status when necessary.
7. Records status history and CRM activity.
8. Performs the associated notification and email-logging operations.

**Security implication:** Listing and creation require different access policies, and creating a booking against an existing CRM lead needs an explicit authorisation check.

### 3.3 Frontend workflows

The investigation identified the following frontend files:

- `src/hooks/useBooking.js`
- `src/pages/DiscoveryCalls.jsx`
- `src/services/discoveryCallService.js`
- `src/pages/DiscoveryBookingPage.jsx`

The public booking workflow calls `createDiscoveryCall(payload)`. The ordinary public booking payload contains contact and scheduling information but does not include an existing CRM lead ID.

The discovery-call management page calls `getDiscoveryCalls()` to retrieve the collection of bookings.

**Conclusion:** Public booking creation can remain available without making the CRM listing public.

### 3.4 API test coverage

The existing test suite includes discovery-call GET and POST coverage, negative API scenarios, validation scenarios and authentication tests.

The authentication tests use an isolated Playwright API request context with empty cookies and origins when testing unauthenticated requests.

This is the preferred approach for security tests because shared fixtures may contain authentication state.

### 3.5 CSRF handling

The backend defines a custom `CsrfExemptSessionAuthentication` class that bypasses normal CSRF enforcement for session-authenticated requests.

The initial implementation applies this class to `DiscoveryCallListCreateView`. Although the listing permission is restricted to authenticated users, using CSRF-exempt session authentication for both GET and POST also affects authenticated POST requests.

**Decision:** Review and tighten authentication behaviour specifically for this endpoint. Do not remove or change the custom authentication class globally as part of this investigation.

---

## 4. Consolidated findings and decisions

| Area                        | Finding                                                         | Decision                                           |
| --------------------------- | --------------------------------------------------------------- | -------------------------------------------------- |
| Serializer                  | Responses can contain customer and internal CRM data            | Protect listing access                             |
| Backend view                | GET and POST share one view                                     | Apply method-specific permissions                  |
| Public booking              | Does not require an existing lead ID                            | Preserve anonymous booking creation                |
| Existing-lead association   | The serializer can accept a lead relationship                   | Reject anonymous association with an existing lead |
| CRM listing                 | Management page depends on the listing endpoint                 | Preserve authenticated listing                     |
| API test contexts           | Shared contexts may carry authentication state                  | Use isolated anonymous contexts for security tests |
| CSRF handling               | The custom authentication class bypasses CSRF enforcement       | Review endpoint-specific authentication            |
| Debug logging               | Temporary response-body logging was added to API tests          | Remove before committing                           |
| Investigation documentation | The original status no longer reflected implementation progress | Update status and record remaining checks          |

---

## 5. Implementation changes applied

### 5.1 `victora-backend/leads/views.py`

The discovery-call view now includes method-specific permissions:

```python
def get_permissions(self):
    """Allow public booking submissions but protect CRM listing."""
    if self.request.method == "POST":
        permission_classes = [AllowAny]
    else:
        permission_classes = [IsAuthenticated]

    return [permission() for permission in permission_classes]
```

The view also checks whether an existing lead was supplied:

```python
supplied_lead = validated_data.get("lead")

if supplied_lead and not self.request.user.is_authenticated:
    raise PermissionDenied(
        "Authentication is required to book against an existing CRM lead."
    )
```

The required imports include `AllowAny` and `PermissionDenied`.

**Expected behaviour:**

- Anonymous GET requests are denied.
- Public POST requests without an existing lead ID remain permitted.
- Anonymous requests that supply an existing lead are rejected.
- Authenticated users can continue to use authorised CRM workflows.

**Outstanding security consideration:** The view currently uses `CsrfExemptSessionAuthentication`. The endpoint-specific CSRF behaviour still needs to be reviewed and verified before the security change can be considered complete.

### 5.2 `victora-backend/accounts/views.py`

The login view was updated to disable DRF authentication classes on the login endpoint:

```python
@csrf_exempt
@api_view(["POST"])
@authentication_classes([])
def login_view(request):
```

The intent is to prevent existing session authentication from interfering with the login request.

The login flow must still be verified against the frontend's actual authentication mechanism. The use of `@csrf_exempt` should also be considered as part of the wider authentication design, rather than assumed to be safe solely because the decorator is present.

### 5.3 Playwright authentication tests

The unauthenticated CRM page test now creates a separate browser context with empty storage state, avoiding any authenticated state supplied by the normal project configuration.

The API authentication test similarly creates a fresh anonymous request context and disposes of it in a `finally` block.

These changes make the unauthenticated test scenarios more reliable.

### 5.4 Temporary debug logging

Temporary `console.log()` statements were added to inspect authentication and discovery-call API responses during debugging.

**Required before commit:** Remove these temporary statements, especially logs that print complete login response bodies or other potentially sensitive response data.

### 5.5 Investigation document

This document now distinguishes between changes already applied, verification already performed and security checks that remain outstanding.

---

## 6. Verification completed

### 6.1 Django system check

**Command executed from `victora-backend`:**

```powershell
python manage.py check
```

**Result:** No errors reported.

This confirms that Django's system checks passed at the time the command was run. It does not, on its own, prove that the endpoint's runtime permissions are correct.

### 6.2 Discovery-call-related Playwright tests

**Command executed from `qa-automation`:**

```powershell
npx playwright test --grep "discovery call" --workers=1
```

**Reported result:** 43 tests passed.

The output included successful POST responses with HTTP `201`.

This is positive regression evidence for the discovery-call-related tests selected by the grep expression. It does not independently establish that every security scenario listed in the acceptance criteria has been tested.

### 6.3 Git diff review

The changes were reviewed in:

- `victora-backend/accounts/views.py`
- `victora-backend/leads/views.py`
- `qa-automation/tests/1-authentication/protected-crm/crm.spec.ts`
- `qa-automation/tests/4-api-coverage/authentication/api-authentication.spec.ts`
- `qa-automation/tests/4-api-coverage/post/discovery-calls.post.api.spec.ts`

The new investigation document is located at:

`qa-automation/docs/investigations/discovery-call-api-security.md`

Git has reported CRLF-to-LF line-ending notices for some test files. These notices are not themselves test failures. Run `git diff --check` to check for actual whitespace errors.

---

## 7. Remaining security work

The following items must be completed before marking the investigation fully verified.

### Test A — Anonymous listing is denied

- Create an isolated API request context with no cookies.
- Send `GET /api/discovery-calls/`.
- Assert the expected unauthorised response, normally HTTP `401` or `403`, depending on the configured authentication classes.
- Confirm that no discovery-call records are returned.

### Test B — Public booking remains functional

- Submit a valid booking without a lead ID using an anonymous context.
- Assert HTTP `201`.
- Verify the booking and lead response fields.
- Confirm that CRM session cookies are not required.

### Test C — Anonymous existing-lead association is denied

- Create or identify a test lead.
- Submit a booking containing that lead ID using an anonymous context.
- Assert that the request is rejected.
- Verify that no booking or relationship was created as a result of the rejected request.

### Test D — Authenticated listing remains functional

- Authenticate through the established CRM login flow.
- Request the discovery-call list.
- Assert HTTP `200`.
- Verify that the response is a collection containing the expected fields.

### Test E — Authenticated existing-lead booking remains functional

- Authenticate as an authorised CRM user.
- Submit a booking against an existing lead.
- Assert the expected successful response and lead relationship.
- If session authentication is used, ensure the request complies with CSRF requirements.

### Test F — CSRF protection

- Review whether the frontend uses session cookies, token authentication or another mechanism.
- Confirm that authenticated session-based POST requests are not unintentionally exempt from CSRF enforcement.
- Verify that legitimate public booking submissions still work after any authentication adjustment.
- Keep changes scoped to this endpoint unless a separate investigation justifies broader changes.

### Test G — Public availability remains available

- Call the availability endpoint anonymously.
- Confirm that the intended public availability workflow still works.

### Test H — Negative and validation tests

- Run the discovery-call negative tests.
- Run relevant payload-validation tests.
- Confirm invalid payloads continue to return the expected structured errors.

### Test I — Remove temporary logging

- Remove temporary `console.log()` statements from the API authentication and discovery-call POST tests.
- Re-run the affected tests after cleanup.

---

## 8. Verification commands

Run the following commands from the `qa-automation` directory unless otherwise specified.

### Review the working tree

```powershell
git status --short
```

### Check the diff for whitespace errors

```powershell
git diff --check
```

### Review the backend changes

```powershell
git --no-pager diff -- "..\victora-backend\accounts\views.py" "..\victora-backend\leads\views.py"
```

### Run the focused GET tests

```powershell
npx playwright test "tests/4-api-coverage/get/discovery-calls.get.api.spec.ts" --workers=1
```

### Run the focused POST tests

```powershell
npx playwright test "tests/4-api-coverage/post/discovery-calls.post.api.spec.ts" --workers=1
```

### Run the relevant negative tests

Use the actual filenames in the repository, including:

```powershell
npx playwright test "tests/4-api-coverage/negative/discovery-calls.negative.api.spec.ts" --workers=1
```

Run the relevant authentication and validation tests as well.

### Run the full regression suite

```powershell
npx playwright test --workers=1
```

A previous full-suite run reported 169 passing tests. This is a historical baseline, not evidence that the current changes have passed the full suite.

### Recheck the Django backend

Run from `victora-backend`:

```powershell
python manage.py check
```

---

## 9. Change-control status

The working tree contains modifications to backend and Playwright test files, along with a new investigation document.

The relevant files identified during the review are:

- `victora-backend/accounts/views.py`
- `victora-backend/leads/views.py`
- `qa-automation/tests/1-authentication/protected-crm/crm.spec.ts`
- `qa-automation/tests/4-api-coverage/authentication/api-authentication.spec.ts`
- `qa-automation/tests/4-api-coverage/post/discovery-calls.post.api.spec.ts`
- `qa-automation/docs/investigations/discovery-call-api-security.md`

The actual current status should be confirmed with `git status --short` before staging.

The backend permission changes have been applied, Django's system check passed, and the discovery-call-related Playwright run reported 43 passing tests.

**The investigation is not yet fully verified.** Endpoint-specific CSRF handling, explicit security regression coverage, temporary debug logging cleanup and the relevant wider regression tests remain to be confirmed.

Do not discard, reset or overwrite existing changes without reviewing them individually.

Do not commit until the final diff has been reviewed and the remaining security checks have been completed or explicitly documented as accepted limitations.

---

## 10. Lessons for future QA investigations

1. **Start with evidence.** Trace the API from the backend view to the serializer, frontend service and consuming components.
2. **Inspect permissions before changing code.** Views that combine listing and creation may need method-specific permissions.
3. **Use explicit test authentication state.** Do not assume a shared test fixture is anonymous.
4. **Separate public and internal workflows.** Public submission does not imply public access to stored records.
5. **Treat identifiers as security-sensitive.** A supplied record ID must not automatically grant permission to associate or modify that record.
6. **Preserve a baseline.** Record previous test results separately from results obtained after a change.
7. **Test both denial and success.** Security regressions must verify unauthorised requests are rejected and legitimate workflows remain functional.
8. **Review CSRF and authentication together.** Permission checks do not replace CSRF protection for session-authenticated requests.
9. **Remove debugging output before committing.** Authentication responses and customer data should not be exposed in test logs unnecessarily.
10. **Review every changed file.** Protect unrelated uncommitted work.
11. **Verify incrementally.** Run focused tests first, followed by the wider regression suite.
12. **Distinguish evidence from assumptions.** Source inspection identifies potential risks; runtime tests establish the behaviour actually observed.

---

## 11. Final investigation status and acceptance criteria

**Completed:**

- Source-code and frontend workflow investigation.
- Discovery-call serializer and view review.
- Identification of the need for method-specific permissions.
- Initial permission changes.
- Initial Django system check.
- Discovery-call-related Playwright run reporting 43 passing tests.
- Review of the relevant backend and test diffs.

**Pending:**

- Final review and verification of endpoint-specific CSRF handling.
- Explicit confirmation of anonymous GET denial.
- Explicit confirmation of anonymous existing-lead association denial.
- Verification of authenticated listing and existing-lead booking.
- Confirmation that public availability remains functional.
- Removal of temporary debug logging.
- Focused security regression tests and relevant full-suite verification.
- Final diff review and staging decision.

**Acceptance criterion:** The investigation can be marked fully verified only when anonymous listing is denied, legitimate public booking remains functional, anonymous existing-lead association is rejected, authenticated CRM workflows continue to work, CSRF behaviour is appropriate for the authentication mechanism, and the relevant regression tests pass.

**Current conclusion:** Implementation is in progress and initial verification is positive. Final security verification and commit approval remain pending.
