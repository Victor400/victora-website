# US4.0 — CRM Authentication

## User Story

As an administrator, I want CRM access protected so lead information remains secure.

---

## Business Value

The CRM contains sensitive prospect and business information.

Authentication ensures:

- Lead data remains secure
- Only authorised users can access CRM functionality
- Future role-based permissions can be implemented
- The platform is prepared for SaaS expansion

---

## Acceptance Criteria

### Authentication

- Login page available
- Username and password supported
- Authentication validated against Django users

### Security

- CRM routes protected
- Lead detail routes protected
- Unauthenticated users redirected to login

### Session Management

- Session authentication enabled
- Logged-in users remain authenticated after refresh
- Logout supported

---

## Technical Design

### Backend

Created Accounts application.

Endpoints:

```text
POST /api/auth/login/
POST /api/auth/logout/
GET  /api/auth/me/
```

Authentication Method:

```text
Django Session Authentication
```

Authentication Flow:

```text
User Login
      ↓
Authenticate User
      ↓
Create Session
      ↓
Return User Information
      ↓
Access CRM
```

---

### Frontend

Components Created:

```text
src/context/AuthContext.jsx
src/components/ProtectedRoute.jsx
src/pages/Login.jsx
```

Responsibilities:

#### AuthContext

Provides:

- Current user state
- Session validation
- Authentication status

#### ProtectedRoute

Protects:

```text
/crm
/crm/leads/:id
```

Behaviour:

```text
Authenticated → Allow Access

Unauthenticated → Redirect /login
```

#### Login Page

Provides:

- Username field
- Password field
- Login button
- Authentication error handling

---

## Route Protection

### Public Routes

```text
/
/privacy-policy
/terms-of-use
/cookie-policy
```

### Protected Routes

```text
/ crm
/ crm/leads/:id
```

---

## Session Management

Current User Check:

```text
GET /api/auth/me/
```

Behaviour:

```text
200 OK
→ User authenticated

403 Forbidden
→ User not authenticated
```

Logout:

```text
POST /api/auth/logout/
```

Result:

```text
Session destroyed
User redirected to /login
```

---

## Files Added

### Backend

```text
accounts/
├── views.py
├── serializers.py
├── urls.py
```

### Frontend

```text
src/context/AuthContext.jsx
src/components/ProtectedRoute.jsx
src/pages/Login.jsx
```

### Configuration

```text
config/settings.py
config/urls.py
```

---

## Testing Completed

### Backend Tests

- Login endpoint returns authenticated user
- Current user endpoint returns user data
- Logout endpoint destroys session
- Unauthenticated access blocked

### Frontend Tests

- Login page displayed
- Login successful
- Redirect to CRM successful
- CRM protected
- Lead detail protected
- Logout successful
- Session persists after refresh

---

## Outcome

Victora CRM now supports secure authenticated access.

Implemented:

- Login
- Logout
- Session Authentication
- Protected Routes
- Current User Management

This provides the security foundation required for:

- US4.1 CRM Role Permissions
- US4.2 Lead Status Workflow
- US4.3 Activity Timeline
- Future SaaS multi-user access

---

## Status

✅ Complete

Sprint:

```text
Sprint 4
```

User Story:

```text
US4.0
```
