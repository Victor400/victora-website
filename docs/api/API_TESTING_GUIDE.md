# API Testing Guide

**Project:** Victora Technology  
**Version:** v4.5.2  
**Module:** Discovery Call Booking API  
**Framework:** Django REST Framework  
**Testing Tool:** Postman

---

# Purpose

This guide explains how to test the Victora Technology REST APIs using Postman.

The API collection is version controlled within this repository to ensure consistent testing across development, staging, and future production environments.

---

# API Documentation Structure

```text
docs/
└── api/
    ├── API_TESTING_GUIDE.md
    └── postman/
        ├── collections/
        │   └── Victora_API.postman_collection.json
        └── environments/
            └── Local_Development.postman_environment.json
```

---

# Requirements

Before testing APIs ensure:

- Python virtual environment activated
- Django server running
- Database migrated
- Sample Lead exists
- Local Development environment selected in Postman

Start the server:

```bash
python manage.py runserver
```

Default API URL

```
http://127.0.0.1:8000/api/
```

---

# Importing into Postman

Import the following files:

```
docs/api/postman/collections/Victora_API.postman_collection.json
```

and

```
docs/api/postman/environments/Local_Development.postman_environment.json
```

After importing, select:

```
Environment
↓

Local Development
```

---

# Environment Variables

| Variable  | Value                     |
| --------- | ------------------------- |
| baseUrl   | http://127.0.0.1:8000/api |
| leadId    | 1                         |
| bookingId | 1                         |

These variables allow requests to be reused without changing URLs.

---

# Current API Modules

The Victora API collection currently contains:

## Leads

- Create Lead

---

## CRM

- CRM Dashboard
- Lead Detail
- Lead Notes
- Lead Activity Timeline
- Lead Status History
- Update Lead Status

---

## Discovery Calls

- Retrieve Discovery Calls
- Create Discovery Call
- Available Time Slots

---

## Authentication

Reserved for future implementation.

---

# Discovery Call API

## Retrieve Discovery Calls

### Request

```
GET {{baseUrl}}/discovery-calls/
```

Expected Response

```json
[
  {
    "id": 1,
    "lead": 1,
    "scheduled_at": "...",
    "status": "scheduled"
  }
]
```

---

## Available Time Slots

### Request

```
GET {{baseUrl}}/discovery-calls/availability/
```

Expected Response

```json
{
  "available_slots": ["2026-07-15T09:00:00Z", "2026-07-15T10:00:00Z"]
}
```

---

## Create Discovery Call

### Request

```
POST {{baseUrl}}/discovery-calls/
```

Headers

```
Content-Type: application/json
```

Body

```json
{
  "lead": 1,
  "scheduled_at": "2026-07-15T10:00:00Z",
  "duration_minutes": 30,
  "meeting_type": "google_meet",
  "status": "scheduled",
  "notes": "Initial Discovery Meeting",
  "meeting_link": "",
  "timezone": "Europe/London"
}
```

Expected Response

```json
{
  "id": 3,
  "lead": 1,
  "scheduled_at": "2026-07-15T10:00:00Z",
  "status": "scheduled"
}
```

---

# Recommended Testing Order

1. Create Lead
2. Retrieve Lead
3. CRM Dashboard
4. Retrieve Discovery Calls
5. Retrieve Available Slots
6. Create Discovery Call
7. Retrieve Discovery Calls again
8. Update Lead Status
9. Retrieve Activity Timeline

---

# Validation Checklist

Before merging a feature, verify:

- API returns correct status codes
- Validation messages are meaningful
- Invalid requests # API Testing Guide

**Project:** Victora Technology  
**Product:** Victora CRM & Sales Platform  
**Version:** v4.5.2  
**Framework:** Django REST Framework  
**API Version:** v1 (planned)  
**Testing Tool:** Postman  
**Owner:** Victor Adesina

---

# Overview

This document defines the API testing strategy for the Victora Technology platform.

The objective is to ensure every backend endpoint is:

- Functional
- Secure
- Well documented
- Repeatable
- Version controlled
- Ready for CI/CD automation

The Postman workspace is maintained alongside the application source code so every release contains an up-to-date API test suite.

---

# API Documentation Structure

```text
docs/
└── api/
    ├── API_REFERENCE.md
    ├── API_CHANGELOG.md
    ├── API_TESTING_GUIDE.md
    ├── POSTMAN_WORKFLOW.md
    │
    └── postman/
        ├── collections/
        │   └── Victora_Technology_API.postman_collection.json
        │
        └── environments/
            └── Local_Development.postman_environment.json
```

---

# Development Requirements

Before testing APIs, ensure the following:

- Python virtual environment activated
- Django server running
- Database migrations applied
- Sample Lead exists
- Local Development environment selected in Postman
- Latest Postman collection imported

Start the backend:

```bash
python manage.py runserver
```

Default API URL

```text
http://127.0.0.1:8000/api/
```

Future Production URL

```text
https://api.victora-tech.co.uk/api/v1/
```

---

# Importing into Postman

Import the following files:

```text
docs/api/postman/collections/Victora_Technology_API.postman_collection.json
```

and

```text
docs/api/postman/environments/Local_Development.postman_environment.json
```

Select the environment:

```text
Local Development
```

---

# Environment Variables

| Variable  | Value                     |
| --------- | ------------------------- |
| baseUrl   | http://127.0.0.1:8000/api |
| leadId    | 1                         |
| bookingId | 1                         |

These variables allow requests to be reused without changing endpoint URLs.

---

# API Modules

The current Postman workspace is organised into functional modules.

## Leads

Responsible for capturing and qualifying new enquiries.

Endpoints

- Create Lead

---

## CRM

Responsible for CRM operations.

Endpoints

- CRM Dashboard
- Lead Detail
- Lead Notes
- Lead Activity Timeline
- Lead Status History
- Update Lead Status

---

## Discovery Calls

Responsible for scheduling consultations.

Endpoints

- Retrieve Discovery Calls
- Create Discovery Call
- Available Time Slots

---

## Authentication

Reserved for future implementation.

Future endpoints include:

- Login
- Logout
- Refresh Token
- Current User

---

# Discovery Call Endpoints

## Retrieve Discovery Calls

Request

```http
GET {{baseUrl}}/discovery-calls/
```

Expected Status

```
200 OK
```

Example Response

```json
[
  {
    "id": 1,
    "lead": 1,
    "lead_name": "Test User",
    "lead_email": "test@example.com",
    "scheduled_at": "2026-07-15T10:00:00Z",
    "formatted_scheduled_at": "15 July 2026 at 10:00",
    "duration_minutes": 30,
    "meeting_type": "google_meet",
    "status": "scheduled",
    "notes": "Initial discovery meeting",
    "meeting_link": "",
    "timezone": "Europe/London"
  }
]
```

---

## Retrieve Available Time Slots

Request

```http
GET {{baseUrl}}/discovery-calls/availability/
```

Expected Status

```
200 OK
```

Example Response

```json
{
  "available_slots": ["2026-07-15T09:00:00Z", "2026-07-15T10:00:00Z"]
}
```

---

## Create Discovery Call

Request

```http
POST {{baseUrl}}/discovery-calls/
```

Headers

```text
Content-Type: application/json
```

Body

```json
{
  "lead": 1,
  "scheduled_at": "2026-07-15T10:00:00Z",
  "duration_minutes": 30,
  "meeting_type": "google_meet",
  "status": "scheduled",
  "notes": "Initial Discovery Meeting",
  "meeting_link": "",
  "timezone": "Europe/London"
}
```

Expected Status

```
201 Created
```

Example Response

```json
{
  "id": 3,
  "lead": 1,
  "scheduled_at": "2026-07-15T10:00:00Z",
  "status": "scheduled"
}
```

---

# Recommended API Testing Workflow

Run API tests in the following order:

1. Create Lead
2. Retrieve Lead
3. CRM Dashboard
4. Retrieve Discovery Calls
5. Retrieve Available Time Slots
6. Create Discovery Call
7. Retrieve Discovery Calls
8. Update Lead Status
9. Retrieve Activity Timeline

---

# Standard Postman Tests

Every request should include basic validation.

```javascript
pm.test('Status code is successful', function () {
  pm.expect([200, 201]).to.include(pm.response.code);
});

pm.test('Response is JSON', function () {
  pm.response.to.be.json;
});
```

Future requests will also validate:

- Response schema
- Response time
- Business rules
- Error handling

---

# Validation Checklist

Before merging any feature:

- Endpoint accessible
- Correct HTTP status returned
- Validation rules enforced
- Serializer output verified
- Database record created/updated
- Relationships verified
- Error responses meaningful
- Postman request updated
- Documentation updated

---

# Engineering Standards

Every new endpoint must include:

- URL
- Serializer
- View
- Validation
- Database integration
- Postman request
- Documentation
- Screenshot (where applicable)

---

# Continuous Integration Roadmap

Future CI/CD automation will include:

- Newman CLI
- GitHub Actions
- Automated API regression testing
- Contract testing
- Performance testing
- Security testing
- OpenAPI validation

---

# Future API Modules

The API platform will continue expanding with:

- Authentication
- Email Automation
- Proposal Generator
- Client Portal
- Analytics
- Business Intelligence
- AI Lead Scoring
- Multi-Tenant SaaS
- Subscription Management
- Notifications
- Audit Logs

---

# Version History

| Version | Description                    |
| ------- | ------------------------------ |
| v1.0    | Lead Management API            |
| v2.0    | CRM Foundation APIs            |
| v3.0    | CRM Dashboard APIs             |
| v4.0    | Lead Activity & Status APIs    |
| v4.5    | Discovery Call Booking APIs    |
| Future  | Authentication, AI & SaaS APIs |

---

# Best Practices

- Keep Postman collections under source control.
- Update the collection whenever a new endpoint is added or modified.
- Use environment variables instead of hard-coded URLs.
- Commit API documentation alongside implementation.
- Ensure all new endpoints are manually tested before creating a Pull Request.

---

# Summary

The Victora Technology API testing framework provides a consistent, version-controlled approach to validating backend functionality.

By maintaining the Postman workspace, API documentation, and testing guide alongside the application source code, the platform supports reliable development, repeatable testing, and a smooth transition towards automated CI/CD pipelines and future SaaS expansion. rejected

- Records are stored in the database
- Relationships are correctly created
- Serializer output is accurate
- API documentation is updated
- Postman collection is updated

---

# Engineering Standards

Every new API endpoint should include:

- URL configuration
- Serializer
- View
- Validation
- Postman request
- Documentation
- Screenshot (where applicable)

---

# Future API Modules

The Postman collection will expand to include:

- Authentication
- Email Automation
- Proposal Generator
- Client Portal
- Analytics
- AI Lead Scoring
- Multi-Tenant Administration
- Subscription Management
- Notifications
- Audit Logs

---

# Continuous Integration

All APIs should eventually be validated through automated API tests within the CI/CD pipeline.

Future enhancements include:

- Newman CLI execution
- GitHub Actions API testing
- Automated regression suites
- Performance testing
- Security testing

---

# Version History

| Version | Description                 |
| ------- | --------------------------- |
| v1.0    | Lead Management API         |
| v2.0    | CRM APIs                    |
| v3.0    | Discovery Call Booking APIs |
| Future  | Authentication & SaaS APIs  |

---

# Summary

The Victora API testing framework provides a repeatable, version-controlled approach to validating backend functionality.

Maintaining the Postman collection alongside the application code ensures consistency, improves collaboration, and supports future automation within the software delivery lifecycle.
