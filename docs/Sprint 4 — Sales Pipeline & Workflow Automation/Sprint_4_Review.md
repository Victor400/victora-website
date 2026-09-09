# Sprint 4 Review — Sales Pipeline & Workflow Automation

## Sprint Summary

Sprint 4 transformed Victora CRM from a lead-management foundation into a complete sales workflow platform.

The completed system now supports the full commercial journey from initial client interest through discovery, opportunity management, pipeline progression, and revenue forecasting.

---

## Sprint Goal

Transform the Victora CRM foundation into a structured sales management platform capable of managing leads, discovery calls, opportunities, sales progression, and revenue forecasting through a defined end-to-end pipeline.

---

## Final Sprint Status

✅ Complete

---

## Completed User Stories

| User Story | Description                      | Status      |
| ---------- | -------------------------------- | ----------- |
| US4.0      | CRM Authentication               | ✅ Complete |
| US4.1      | CRM Role Permissions             | ✅ Complete |
| US4.2      | Lead Status Workflow Management  | ✅ Complete |
| US4.3      | CRM Activity Timeline            | ✅ Complete |
| US4.4      | Sales Pipeline Dashboard         | ✅ Complete |
| US4.5      | Discovery Call Booking           | ✅ Complete |
| US4.6      | Discovery Call Management        | ✅ Complete |
| US4.7      | Opportunity Tracking             | ✅ Complete |
| US4.8      | Lead Magnet & Client Acquisition | ✅ Complete |

---

## CRM Authentication

The CRM is protected through an authenticated internal workspace.

Completed functionality includes:

- Secure login
- Session authentication
- Protected routes
- Authenticated CRM layout
- Logout
- Redirect handling for unauthorised access

---

## Role Permissions

The CRM supports controlled access through the following roles:

- CRM Admin
- CRM Manager
- CRM Sales
- CRM Viewer

These roles provide the foundation for controlling access to sensitive CRM functionality and business data.

---

## Lead Status Workflow

The CRM supports structured lead progression through the following stages:

- New
- Qualified
- Discovery Scheduled
- Follow-up
- Proposal Pending
- Proposal Sent
- Won
- Lost

Completed functionality includes:

- Lead status updates
- Status history
- Automatic audit trail
- Lead status API
- Frontend status management
- Lead detail pages
- Lead notes
- Lead activity visibility
- Lead search
- Lead filtering
- Lead sorting
- Lead pagination

---

## CRM Activity Timeline

CRM activities are recorded to provide visibility into important workflow changes.

Tracked activity includes:

- Lead status updates
- Lead notes
- Discovery-call activity
- Opportunity creation
- Opportunity stage changes
- Discovery-to-opportunity conversion
- Opportunity updates

The activity timeline provides a clear audit history for lead and opportunity progression.

---

## Executive CRM Dashboard

The CRM dashboard provides a summary of sales activity, lead performance, opportunities, and projected revenue.

### Executive Metrics

- Pipeline Value
- Forecast Revenue
- Won Revenue
- Discovery Calls Today

### Lead Metrics

- Total Leads
- New Leads
- Qualified Leads
- Discovery Scheduled
- Follow-up
- Proposal Pending
- Proposals Sent
- Won Leads
- Lost Leads

### Opportunity Metrics

- Total Opportunities
- Open Opportunities
- Won Opportunities
- Lost Opportunities
- Pipeline Value
- Forecast Revenue
- Won Revenue

### Pipeline Health Metrics

- Hot Leads
- Conversion Rate
- Discovery Calls Today
- Won Revenue This Month

### Dashboard Features

- Glassmorphism interface
- Colour-coded workflow stages
- Lead filtering
- Search
- Sorting
- Pagination
- Live pipeline metrics
- Revenue forecasts
- Recent opportunities
- Recent CRM activity
- Discovery-call summary
- Responsive design
- Quick-action navigation

---

## Discovery Call Booking

The application supports two discovery-call booking journeys.

### Public Booking Route

```text
/book-discovery-call
```

This route supports prospects arriving from the public Technology Review workflow.

### Internal CRM Booking Route

```text
/crm/book-discovery-call
```

This route is protected and displayed inside the CRM layout for internal users.

### Booking Features

- Meeting-type selection
- Available-date selection
- Available-time selection
- Contact-detail collection
- Booking confirmation
- Lead association
- Public and internal booking support
- Availability API integration
- Responsive booking interface

---

## Discovery Call Management

A dedicated discovery-call workspace is available at:

```text
/crm/discovery
```

Completed functionality includes:

- View all discovery calls
- Discovery-call metrics
- Search by name, email, or company
- Filter by booking status
- Update booking status
- Open associated lead
- Refresh discovery data
- Schedule a new discovery call
- Responsive discovery cards
- Loading states
- Error states
- Empty states

Supported booking statuses are aligned with backend validation.

---

## Opportunity Management

Discovery calls can be converted into sales opportunities.

Completed functionality includes:

- Opportunity creation
- Opportunity editing
- Opportunity deletion
- Lead association
- Discovery-call association
- Estimated opportunity value
- Probability management
- Expected close date
- Opportunity description
- Opportunity activity history
- Discovery-to-opportunity conversion

### Opportunity Stages

- Prospect
- Qualified
- Proposal
- Negotiation
- Won
- Lost

---

## Opportunity Pipeline

A dedicated opportunity pipeline is available at:

```text
/crm/pipeline
```

Completed functionality includes:

- Six-stage opportunity board
- Drag-and-drop stage movement
- Manual stage selection
- Opportunity value totals
- Stage totals
- Lead links
- Forecast calculations
- Loading and error handling
- Responsive layout
- Persistent stage updates

### Responsive Layout

- Mobile: one stage per row
- Tablet: two stages per row
- Desktop: three stages per row
- Large desktop: six stages across

---

## Revenue Forecasting

The CRM calculates weighted revenue forecasts using opportunity value and probability.

```text
Forecast Value = Estimated Value × Probability ÷ 100
```

Forecasting includes:

- Total pipeline value
- Weighted forecast revenue
- Won revenue
- Open opportunity totals
- Won opportunity totals
- Lost opportunity totals
- Dashboard forecast summaries
- Pipeline-level financial visibility

---

## Lead Magnet and Client Acquisition

The Technology Review form acts as the primary lead-generation entry point.

Completed journey:

```text
Public Website
      ↓
Technology Review
      ↓
CRM Lead Created
      ↓
Lead Detail
      ↓
Discovery Call Booking
      ↓
Discovery Call Management
      ↓
Opportunity Conversion
      ↓
Opportunity Pipeline
      ↓
Revenue Forecasting
```

This provides Victora Technology with an integrated journey from initial client interest through commercial opportunity management.

---

## CRM Routes Delivered

| Route                      | Purpose                             | Access    |
| -------------------------- | ----------------------------------- | --------- |
| `/crm`                     | Executive CRM dashboard             | Protected |
| `/crm/leads/:id`           | Lead detail and management          | Protected |
| `/crm/discovery`           | Discovery-call management workspace | Protected |
| `/crm/book-discovery-call` | Internal discovery-call booking     | Protected |
| `/crm/pipeline`            | Opportunity pipeline                | Protected |
| `/book-discovery-call`     | Public discovery-call booking       | Public    |
| `/login`                   | CRM authentication                  | Public    |

---

## Technical Architecture Delivered

### Frontend

- React
- Vite
- Tailwind CSS
- Manual pathname routing
- Protected routes
- Reusable CRM layout
- Responsive CRM sidebar
- Responsive CRM header
- Service-layer API integration

### Backend

- Django
- Django REST Framework
- Session authentication
- CSRF protection
- Lead APIs
- Discovery-call APIs
- Opportunity APIs
- Forecast APIs
- Activity logging
- Status validation

---

## CRM Application Flow

```text
Public Website
      │
      ├── Technology Review
      │        ↓
      │     Lead API
      │
      └── Public Discovery Booking
               ↓
            Discovery API

CRM Workspace
      │
      ├── Dashboard
      ├── Lead Detail
      ├── Discovery Calls
      ├── Internal Booking
      ├── Opportunity Pipeline
      └── Revenue Forecasting
```

---

## Sprint Acceptance Criteria

Sprint 4 is considered complete because the following end-to-end workflow is operational:

1. A prospect submits a Technology Review.
2. A CRM lead is created.
3. An authenticated CRM user opens the lead.
4. Notes and activities can be recorded.
5. A discovery call can be scheduled.
6. The discovery call appears in the CRM workspace.
7. The discovery-call status can be updated.
8. A completed discovery call can be converted into an opportunity.
9. The opportunity appears in the pipeline.
10. The opportunity can be moved between stages.
11. Changes persist after refresh.
12. Dashboard totals and revenue forecasts update.
13. Public and internal booking routes work independently.
14. CRM navigation works across desktop and mobile layouts.

---

## Sprint Outcome

Sprint 4 successfully transformed Victora CRM from a lead-management foundation into a complete sales workflow platform.

The CRM now supports:

- Lead capture
- Lead qualification
- Discovery-call scheduling
- Discovery-call management
- Opportunity creation
- Opportunity progression
- Pipeline visibility
- Activity tracking
- Revenue forecasting
- End-to-end client acquisition

The platform now provides a strong foundation for future features including reporting, reminders, proposal generation, client onboarding, and workflow automation.

---

## Known Limitations and Future Enhancements

The following items are suitable for future sprints:

- Advanced opportunity pipeline filters
- Global CRM search
- Reports and analytics
- Discovery calendar view
- Tasks and reminders
- Follow-up notifications
- Email integration
- File attachments
- Proposal generation
- Client onboarding automation

---

## Final Sprint Status

✅ Sprint Goal Achieved

✅ All Core User Stories Completed

✅ End-to-End Sales Workflow Operational

✅ Ready for Sprint 4 Closure
