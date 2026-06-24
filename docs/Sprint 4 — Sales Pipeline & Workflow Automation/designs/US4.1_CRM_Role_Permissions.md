# US4.1 — CRM Role Permissions

## Status

🚧 In Progress

---

## User Story

As an administrator, I want different user roles so access can be controlled appropriately.

---

## Business Value

Victora CRM will eventually support multiple internal users.

Role permissions help ensure that users only access the CRM actions they are allowed to perform.

This protects lead data, reduces accidental changes, and prepares the CRM for future SaaS expansion.

---

## Acceptance Criteria

Roles supported:

- Administrator
- Sales
- Consultant

Permissions enforced:

- View permissions
- Edit permissions
- Admin permissions

---

## Implementation Progress

### Commit 1 — CRM Role Setup Command

Completed:

- Created Django management command
- Added default CRM roles
- Used Django Groups for role foundation

Command:

```bash
python manage.py create_crm_roles
```

Roles created:

```text
Administrator
Sales
Consultant
```

---

## Technical Design

Role foundation uses Django Groups.

### Administrator

Intended permissions:

- View all CRM data
- Edit all leads
- Manage notes
- Manage discovery calls
- Manage opportunities
- Access admin-level CRM actions

### Sales

Intended permissions:

- View CRM leads
- Update lead status
- Add notes
- Manage discovery calls
- Manage opportunities

### Consultant

Intended permissions:

- View assigned leads
- View discovery calls
- Add notes
- Read-only access to most CRM data

---

## Files Added

```text
accounts/management/commands/create_crm_roles.py
```

---

## Verification

Verified:

- Management command detected by Django
- Command runs successfully
- CRM groups created in Django
- Groups visible in Django Admin

---

## Remaining Work

Next commits should add:

- Role included in current user API response
- Role-based permission helpers
- Backend permission enforcement
- Frontend role visibility
- UI restrictions based on user role

---

## Outcome So Far

Victora CRM now has the role foundation required for controlled CRM access.

This prepares the platform for enforcing permissions across CRM workflows, lead actions, notes, discovery calls, and opportunities.
