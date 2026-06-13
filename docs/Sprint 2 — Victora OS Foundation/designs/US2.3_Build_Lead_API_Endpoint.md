# US2.3 – Build Lead API Endpoint

## Status

✅ Completed

---

## User Story

As a system administrator, I want a REST API endpoint for lead submissions so that the frontend Technology Review form can submit lead data to the backend for processing and storage.

---

## Acceptance Criteria

| Acceptance Criteria                  | Status |
| ------------------------------------ | ------ |
| Frontend can submit form data to API | ✅     |
| API validates required fields        | ✅     |
| API returns success response         | ✅     |
| Invalid data returns error response  | ✅     |
| CORS enabled for frontend            | ✅     |

---

## Features Implemented

### Django REST Framework

Django REST Framework (DRF) was installed and configured to support API development.

Installed package:

```bash
pip install djangorestframework
```

Added to Django settings:

```python
INSTALLED_APPS = [
    ...
    "rest_framework",
]
```

---

## Lead Serializer

A dedicated serializer was created to validate and process incoming lead data.

### File

```text
leads/serializers.py
```

### Responsibilities

- Validate incoming request data
- Convert JSON payloads into Lead model instances
- Return validation errors when data is invalid

---

## Lead API Endpoint

A dedicated endpoint was created for Technology Review lead submissions.

### Endpoint

```text
POST /api/leads/
```

### Responsibilities

- Accept lead submissions
- Validate incoming data
- Save valid lead records
- Return success responses
- Return validation errors when required

---

## Request Payload

Example request:

```json
{
  "name": "Test User",
  "email": "test@example.com",
  "company": "Test Company",
  "website": "https://example.com",
  "service": "qa",
  "timeline": "immediate",
  "budget": "5_10k",
  "challenge": "We need help improving software quality."
}
```

---

## Success Response

Example:

```json
{
  "success": true,
  "message": "Lead submitted successfully"
}
```

HTTP Status:

```text
201 Created
```

---

## Error Response

Example:

```json
{
  "success": false,
  "errors": {
    "email": ["This field is required."]
  }
}
```

HTTP Status:

```text
400 Bad Request
```

---

## URL Configuration

### Leads URLs

```text
leads/urls.py
```

Configured endpoint:

```python
path("leads/", LeadCreateView.as_view(), name="create-lead")
```

### Project URLs

```text
config/urls.py
```

Registered API routes:

```python
path("api/", include("leads.urls"))
```

---

## Cross-Origin Resource Sharing (CORS)

CORS support was enabled to allow the React frontend to communicate with the Django backend during development.

Installed package:

```bash
pip install django-cors-headers
```

Configured allowed origins:

```python
CORS_ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175",
]
```

---

## Testing

### API Endpoint Tested

```text
http://127.0.0.1:8000/api/leads/
```

### Verification Completed

- Endpoint reachable
- POST requests accepted
- Lead records saved successfully
- Validation working correctly
- Success responses returned
- Error responses returned
- Records visible in Django Admin

---

## Technical Outcome

The Lead API Endpoint provides the foundation for:

- Frontend form integration
- Lead capture automation
- Lead scoring implementation
- Lead workflow management
- Future SaaS expansion

---

## Evidence

Successfully submitted Technology Review leads through the API and verified records were stored in the database and visible within Django Admin.

---

## Git Commits

### Django REST Framework Setup

```text
feat(api): install django rest framework
```

### Lead Endpoint

```text
feat(api): create lead submission endpoint
```

### CORS Configuration

```text
feat(api): enable cors for frontend integration
```
