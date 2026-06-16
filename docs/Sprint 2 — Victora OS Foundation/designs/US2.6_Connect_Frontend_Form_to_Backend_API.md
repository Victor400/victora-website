# US2.6 – Connect Frontend Form to Backend API

## Status

✅ Completed

---

## User Story

As a prospect, I want the Technology Review form to submit successfully so Victora Technology can receive and review my enquiry.

---

## Acceptance Criteria

| Acceptance Criteria                                | Status |
| -------------------------------------------------- | ------ |
| Form sends data to the backend using fetch()       | ✅     |
| Submission works without page reload               | ✅     |
| Required fields are validated before submission    | ✅     |
| API errors are handled and shown to the user       | ✅     |
| Success confirmation is displayed after submission | ✅     |
| Form resets only after successful submission       | ✅     |

---

## Features Implemented

### Frontend Integration

The Technology Review form was integrated with the Django Lead API using the Fetch API.

API Endpoint:

```text
POST http://127.0.0.1:8000/api/leads/
```

---

### Form Submission

Implemented asynchronous submission using:

```javascript
fetch();
```

Benefits:

- No page refresh required
- Improved user experience
- Real-time feedback
- Direct backend integration

---

### Loading State

Added loading state management.

While submission is in progress:

```text
Submitting...
```

is displayed and the submit button is disabled.

Benefits:

- Prevents duplicate submissions
- Improves user feedback
- Provides clear processing indication

---

### Success Handling

When submission succeeds:

- Success message displayed
- Lead stored in database
- Form fields reset
- User remains on page

Example:

```text
Thank you. Your technology review request has been submitted successfully.
```

---

### Error Handling

Implemented API error handling.

Scenarios covered:

- Validation failures
- Backend unavailable
- Network issues
- Unexpected API responses

Example:

```text
Unable to submit your request. Please check your connection and try again.
```

---

### Validation

Validation occurs at multiple levels:

#### Frontend

HTML required fields:

- Name
- Email
- Service
- Timeline
- Budget
- Challenge

#### Backend

Django REST Framework serializer validation.

Benefits:

- Better user experience
- Secure validation
- Prevents invalid records

---

## Data Flow

```text
User
  │
  ▼
Technology Review Form
  │
  ▼
Fetch API Request
  │
  ▼
Django Lead API
  │
  ▼
Serializer Validation
  │
  ▼
Lead Model
  │
  ▼
Database
  │
  ▼
Django Admin Dashboard
```

---

## Verification

### Successful Submission

Verified:

- Form submitted successfully
- No page refresh occurred
- Lead stored in database
- Success message displayed
- Form reset correctly

### Error Handling

Verified:

- API unavailable scenario handled
- User receives error message
- Application remains stable

### Admin Verification

Verified lead appears within:

```text
http://127.0.0.1:8000/admin/
```

---

## Technical Outcome

The Technology Review form now performs real lead capture and stores enquiries directly in the backend database.

This establishes the complete end-to-end lead acquisition workflow.

---

## Evidence

Successfully submitted Technology Review requests from the React frontend and verified persistence within Django Admin.

---

## Git Commit

```text
feat(integration): connect technology review form to lead api
```

---

## Next Story

```text
US2.7 – Lead Scoring Engine
```
