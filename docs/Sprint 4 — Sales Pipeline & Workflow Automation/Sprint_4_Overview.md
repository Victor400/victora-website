# Sprint 4 — Sales Pipeline & Workflow Automation

## Sprint Goal

Transform the Victora CRM foundation into a structured sales management platform capable of managing opportunities, discovery calls, and sales progression through a defined pipeline.

---

## Business Objective

Provide Victora Software Technology with a complete sales workflow system that enables:

- Secure CRM access
- Controlled user permissions
- Lead progression tracking
- Sales pipeline visibility
- Discovery call management
- Opportunity management
- Revenue forecasting

---

## Sprint Status

🚧 In Progress

Sprint Progress:

```text
2 / 8 User Stories Started
1 / 8 User Stories Complete
12.5% Complete
```

---

## Epic 7 — Sales Pipeline & Opportunity Management

| User Story | Description                     | Status      |
| ---------- | ------------------------------- | ----------- |
| US4.0      | CRM Authentication              | ✅ Complete |
| US4.1      | CRM Role Permissions            | ✅ Complete |
| US4.2      | Lead Status Workflow Management | ⏳ Planned  |
| US4.3      | CRM Activity Timeline           | ⏳ Planned  |
| US4.4      | Sales Pipeline Dashboard        | ⏳ Planned  |
| US4.5      | Discovery Call Booking          | ⏳ Planned  |
| US4.6      | Discovery Call Management       | ⏳ Planned  |
| US4.7      | Opportunity Tracking            | ⏳ Planned  |

---

## Completed Features

### US4.0 — CRM Authentication

Implemented:

- Django authentication API
- Login endpoint
- Logout endpoint
- Current user endpoint
- Session-based authentication
- AuthContext implementation
- CRM Login page
- ProtectedRoute component
- CRM route protection
- Lead Detail route protection
- Session persistence
- Logout functionality

---

## In Progress

### US4.1 — CRM Role Permissions

Started:

- CRM role setup command
- Django Group-based role foundation
- Administrator role
- Sales role
- Consultant role

Roles created:

```text
Administrator
Sales
Consultant
```

---

## Sprint Deliverables

### Security

- CRM Authentication ✅
- Role-Based Permissions ✅

### Workflow Management

- Lead Status Tracking ⏳
- CRM Activity Timeline ⏳

### Sales Management

- Sales Pipeline Dashboard ⏳
- Opportunity Tracking ⏳

### Discovery Calls

- Discovery Call Booking ⏳
- Discovery Call Management ⏳

---

## Architecture Added During Sprint

### Frontend

- Login Page
- Auth Context
- Protected Routes
- Session Handling
- Logout Functionality

### Backend

- Authentication API
- Login Endpoint
- Logout Endpoint
- Current User Endpoint
- Session Authentication
- CRM Role Setup Command
- Django Group-Based Role Foundation

---

## Technical Debt / Future Improvements

- Complete role-based API permission enforcement
- Add audit trail
- Add activity logging for authentication and role events
- Add password reset functionality
- Add account lockout protection
- Add remember-me functionality
- Implement JWT support for future SaaS clients

---

## Expected Outcome

At the end of Sprint 4, Victora CRM will support the complete journey from qualified lead through discovery call and opportunity management, creating the foundation for proposal generation and client onboarding.

---

## Next User Story

### US4.1 — CRM Role Permissions

Goal:

Complete role-based access control so Administrators, Sales users, and Consultants have appropriate access to CRM functionality and data.
