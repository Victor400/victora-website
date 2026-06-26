# US4.2 — Lead Status Workflow Management

## User Story

**As an administrator, I want lead statuses tracked so I know where prospects are in the sales process.**

---

# Status

✅ Completed

---

# Business Value

The CRM now supports structured sales progression by allowing every lead to move through a defined workflow while maintaining a complete history of all status changes.

This provides visibility into each opportunity's journey and forms the basis for future pipeline reporting, activity tracking and opportunity management.

---

# Acceptance Criteria

| Requirement              | Status |
| ------------------------ | ------ |
| Status options available | ✅     |
| Status updates supported | ✅     |
| Status changes recorded  | ✅     |
| Current status visible   | ✅     |
| Status history available | ✅     |

---

# Features Delivered

## Status Workflow

Supported statuses:

- New
- Qualified
- Discovery Scheduled
- Proposal Sent
- Won
- Lost

---

## Backend

### Status Change Service

Implemented a reusable service responsible for:

- Updating lead status
- Recording previous status
- Recording new status
- Recording timestamp
- Recording the authenticated user who made the change

---

### Status History Model

Each status change creates a permanent audit record.

Tracked information includes:

- Lead
- Previous status
- New status
- Changed by
- Created date

---

### API Endpoints

#### Update Lead Status

```text
PUT /api/crm/leads/{id}/status/
```

Updates the current lead status and automatically creates a history record.

---

#### Status History

```text
GET /api/crm/leads/{id}/status-history/
```

Returns all historical status changes for the selected lead.

---

# Frontend

The CRM Lead Detail page now includes:

- Current status display
- Status dropdown
- Update Status button
- Success feedback
- Error handling
- Complete status history timeline

---

# Shared Utilities

A reusable formatter utility was introduced.

Location:

```text
src/utils/formatters.js
```

This centralises formatting for:

- Lead Status
- Company Size
- Budget
- Timeline
- System Type
- Services
- Lead Category
- Lead Temperature
- Dates

The utility can now be reused across every CRM page.

---

# Developer Utilities

Added a development management command:

```bash
python manage.py reset_crm_demo
```

This command:

- Clears Lead Notes
- Clears Status History
- Clears Email Activity
- Clears Email Logs
- Resets every lead back to **New**

This provides a clean environment for demonstrations and testing.

---

# Files Created

Backend

- accounts/management/commands/reset_crm_demo.py

Frontend

- src/utils/formatters.js

---

# Files Updated

Backend

- leads/views.py
- leads/urls.py

Frontend

- src/pages/LeadDetail.jsx

---

# Testing

Verified:

- Status updates complete successfully.
- Status history records are automatically created.
- Current status refreshes immediately.
- Status history displays correctly.
- Status formatting is human-readable.
- Reset command restores a clean CRM state.

---

# Outcome

Victora CRM now provides a fully functional lead status workflow with complete audit history, reusable formatting utilities, and a modern status management interface.

This lays the foundation for the Sales Pipeline Dashboard, CRM Activity Timeline and Opportunity Management features in the remaining Sprint 4 work.

---

# Commit History

### Commit 1

Status Workflow Model

### Commit 2

Status Change Service

### Commit 3

Status Update API

### Commit 4

CRM Status Workflow UI
