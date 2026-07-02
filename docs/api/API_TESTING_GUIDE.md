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
- Invalid requests are rejected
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
