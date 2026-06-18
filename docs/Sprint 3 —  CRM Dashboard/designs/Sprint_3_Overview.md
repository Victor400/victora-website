# Sprint 3 — CRM Foundation

## Sprint Goal

Build the foundation of the Victora CRM system to enable lead visibility, filtering, search, and pipeline management.

---

## Sprint Progress

| User Story | Description           | Status      |
| ---------- | --------------------- | ----------- |
| US3.0      | Build CRM Dashboard   | ✅ Complete |
| US3.1      | Lead Detail View      | ✅ Complete |
| US3.2      | Internal Notes System | ⬜ Planned  |

---

## User Story

### US3.0 — Build CRM Dashboard

As an administrator, I want a dedicated CRM dashboard so I can manage leads efficiently.

---

## Acceptance Criteria

### Dashboard Displays All Leads

- Implemented CRM dashboard API endpoint.
- Dashboard retrieves all leads from the database.
- Lead data displayed in CRM dashboard.

### Dashboard Metrics

- Total Leads displayed.
- New Leads displayed.
- Qualified Leads displayed.
- Won Leads displayed.
- Lost Leads displayed.

### Search Functionality

- Search leads by:
  - Name
  - Email
  - Company

### Sorting

- Sort by creation date.
- Sort by lead score.

### Filtering

- Dashboard metric cards can be clicked.
- Clicking a metric filters the lead list.

### Pagination

- Pagination implemented for large lead lists.

---

## Technical Implementation

### Backend

#### API Endpoint

```text
GET /api/crm/dashboard/
```

Returns:

```json
{
  "total_leads": 4,
  "new_leads": 4,
  "qualified_leads": 0,
  "won_leads": 0,
  "lost_leads": 0,
  "leads": [...]
}
```

#### Files Updated

```text
victora-backend/leads/views.py
victora-backend/leads/urls.py
```

---

### Frontend

#### CRM Dashboard Page

```text
src/pages/CRM.jsx
```

Features:

- Dashboard metrics cards
- Lead table
- Search
- Sorting
- Pagination
- Lead filtering

#### Routing

```text
/CRM
```

Added route handling in:

```text
src/main.jsx
```

#### Navigation

CRM access added for development purposes.

Updated:

```text
src/components/Header.jsx
```

---

## Deliverables Completed

### CRM Dashboard

- [x] Dashboard page created
- [x] CRM API endpoint created
- [x] Dashboard metrics displayed
- [x] Lead list displayed
- [x] Search functionality
- [x] Sorting functionality
- [x] Pagination
- [x] Filter by dashboard metrics

### Lead Visibility

- [x] Total Leads
- [x] New Leads
- [x] Qualified Leads
- [x] Won Leads
- [x] Lost Leads

---

## Sprint Outcome

Victora CRM Foundation is now operational.

Administrators can:

- View all leads
- Monitor pipeline metrics
- Search leads
- Sort leads
- Filter leads
- Navigate lead data through pagination

The CRM platform is now ready for:

### Next User Story

US3.1 — Lead Detail View

This will allow administrators to view detailed lead information, qualification answers, lead score insights, notes, and status history.
