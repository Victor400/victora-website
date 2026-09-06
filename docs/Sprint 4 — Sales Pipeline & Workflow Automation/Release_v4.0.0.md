# Release v4.0.0 — Sales Pipeline & Workflow Automation

## Release Information

| Field        | Value                                |
| ------------ | ------------------------------------ |
| Release      | v4.0.0                               |
| Sprint       | Sprint 4                             |
| Release Name | Sales Pipeline & Workflow Automation |
| Branch       | `sprint-4-sales-pipeline`            |
| Status       | ✅ Complete                          |
| Release Type | Feature Release                      |

---

## Release Summary

Victora CRM v4.0.0 completes Sprint 4 and extends the CRM foundation into an integrated sales pipeline and workflow management system.

The release connects the sales journey from:

```text
Lead
  ↓
Discovery Call
  ↓
Opportunity
  ↓
Sales Pipeline
  ↓
Revenue Forecast
```

The release introduces dedicated discovery-call management, opportunity tracking, pipeline management, revenue forecasting and supporting CRM workflow functionality.

---

## Release Objectives

The objectives of v4.0.0 were to:

- Extend the CRM beyond basic lead management.
- Introduce structured discovery-call management.
- Support discovery-call booking.
- Connect discovery calls with CRM leads.
- Convert completed discovery calls into opportunities.
- Track opportunities through sales stages.
- Provide pipeline visibility.
- Calculate weighted revenue forecasts.
- Provide executive-level CRM metrics.
- Maintain activity history throughout the sales workflow.
- Provide responsive CRM interfaces across desktop, tablet and mobile devices.

---

# Features Delivered

## CRM Authentication

The CRM provides authenticated access to protected internal CRM functionality.

Implemented capabilities include:

- CRM login
- Session-based authentication
- Protected CRM routes
- Authenticated CRM workspace
- Logout
- Unauthorised-access protection

---

## CRM Role and Permission Foundation

Sprint 4 establishes role-based access controls for CRM users.

Supported roles include:

- CRM Admin
- CRM Manager
- CRM Sales
- CRM Viewer

The permission structure provides a foundation for controlling access to CRM functionality and business data.

---

## Lead Workflow Management

The CRM supports structured lead progression through the sales journey.

Lead workflow functionality includes:

- Lead status management
- Lead status history
- Lead notes
- Activity tracking
- Discovery-call association
- Opportunity association

---

## CRM Activity Tracking

Important CRM actions are recorded as activity history.

Tracked events include:

- Lead creation
- Lead status changes
- Lead notes
- Discovery bookings
- Discovery status changes
- Opportunity creation
- Opportunity stage changes
- Opportunity updates
- Discovery-to-opportunity conversion

---

# Discovery Call Management

## Public Discovery Booking

Public prospects can access:

```text
/book-discovery-call
```

The public booking workflow supports discovery-call scheduling without requiring CRM authentication.

---

## Internal CRM Booking

Authenticated CRM users can access:

```text
/crm/book-discovery-call
```

This route is displayed within the protected CRM layout.

The separation between public and internal booking prevents public users from entering the protected CRM workspace.

---

## Discovery Management Workspace

CRM users can manage discovery calls from:

```text
/crm/discovery
```

The workspace supports:

- Discovery-call listing
- Discovery metrics
- Search
- Status filtering
- Status updates
- Lead association
- Refresh functionality
- New discovery-call booking

Supported discovery statuses are:

```text
Scheduled
Completed
Cancelled
No Show
```

---

# Opportunity Management

## Opportunity Tracking

CRM users can manage commercial opportunities including:

- Opportunity creation
- Opportunity viewing
- Opportunity editing
- Opportunity deletion
- Lead association
- Discovery-call association
- Opportunity value
- Probability
- Expected close date
- Sales stage
- Description

---

## Discovery-to-Opportunity Conversion

Completed discovery calls can be converted into opportunities.

The conversion maintains the relationship between:

```text
Lead
  ↓
Discovery Call
  ↓
Opportunity
```

This reduces duplicate data entry and preserves the sales history.

---

# Opportunity Pipeline

The opportunity pipeline is available at:

```text
/crm/pipeline
```

Supported stages include:

```text
Prospect
Qualified
Proposal
Negotiation
Won
Lost
```

Pipeline functionality includes:

- Opportunity cards
- Stage management
- Stage movement
- Opportunity values
- Probability
- Expected close dates
- Stage totals
- Pipeline totals
- Persistent updates
- Responsive layouts

---

# Revenue Forecasting

Weighted revenue forecasting is supported using opportunity value and probability.

```text
Forecast Revenue = Estimated Value × Probability ÷ 100
```

Example:

```text
Estimated Value = £10,000
Probability = 60%

Forecast Revenue = £6,000
```

Dashboard and pipeline views provide visibility of:

- Pipeline value
- Forecast revenue
- Won revenue
- Open opportunities
- Won opportunities
- Lost opportunities

---

# Executive Dashboard

The CRM dashboard provides a central view of sales activity.

The dashboard includes:

- Lead metrics
- Discovery metrics
- Opportunity metrics
- Pipeline metrics
- Revenue metrics
- Recent opportunities
- Recent activity
- Quick actions

Primary CRM route:

```text
/crm
```

---

# Routes Delivered

| Route                      | Purpose                 | Access    |
| -------------------------- | ----------------------- | --------- |
| `/login`                   | CRM authentication      | Public    |
| `/crm`                     | Executive CRM dashboard | Protected |
| `/crm/leads/:id`           | Lead detail             | Protected |
| `/crm/discovery`           | Discovery management    | Protected |
| `/crm/book-discovery-call` | Internal booking        | Protected |
| `/crm/pipeline`            | Opportunity pipeline    | Protected |
| `/book-discovery-call`     | Public booking          | Public    |

---

# Technical Architecture

## Frontend

The frontend uses:

- React
- Vite
- Tailwind CSS
- JavaScript
- Manual pathname routing
- Protected route components
- Reusable CRM layout
- Frontend service layer

---

## Backend

The backend uses:

- Python
- Django
- Django REST Framework
- Django ORM
- Session authentication

The backend provides:

- Authentication
- Permission enforcement
- Lead APIs
- Discovery APIs
- Opportunity APIs
- Dashboard metrics
- Activity logging
- Validation
- Revenue calculations

---

# Data Relationships

The release establishes the following core relationships:

```text
Lead
 ├── Notes
 ├── Activities
 ├── Discovery Calls
 └── Opportunities

Discovery Call
 ├── Lead
 └── Opportunity

Opportunity
 ├── Lead
 ├── Discovery Call
 └── Activities
```

---

# Security

Security considerations included in the release:

- Protected CRM routes
- Session authentication
- CSRF protection
- Backend permission enforcement
- Role-based access foundation
- Public/internal route separation
- Backend validation
- Restricted CRM functionality

Frontend route protection is supplemented by backend permission enforcement.

---

# Responsive Design

Sprint 4 functionality has been designed for:

### Desktop

- Full CRM navigation
- Multi-column dashboards
- Full opportunity pipeline
- Expanded management interfaces

### Tablet

- Responsive CRM layouts
- Adapted pipeline layout
- Responsive discovery workspace

### Mobile

- Mobile CRM navigation
- Stacked dashboard cards
- Responsive discovery cards
- Mobile-friendly opportunity pipeline
- Touch-friendly controls

---

# Testing and Validation

The release has been validated through functional testing of the Sprint 4 workflow.

Verified areas include:

- CRM authentication
- Protected routes
- Dashboard loading
- Discovery booking
- Discovery management
- Discovery status updates
- Lead association
- Discovery-to-opportunity conversion
- Opportunity creation
- Opportunity updates
- Opportunity stage changes
- Pipeline persistence
- Revenue forecasting
- Responsive layouts
- Error and loading states

---

# Bug Fixes and Refinements

Sprint 4 included refinements to ensure consistency between frontend and backend behaviour.

Key fixes include:

- Corrected CRM dashboard discovery booking navigation.
- Moved internal discovery booking under the CRM namespace.
- Separated public and internal booking routes.
- Added the dedicated discovery management workspace.
- Improved responsive opportunity pipeline behaviour.
- Aligned discovery status options with backend-supported values.
- Removed unsupported discovery status values from the frontend.
- Improved CRM navigation consistency.

---

# Documentation

The release is documented through:

```text
docs/sprints/Sprint_4_Overview.md
docs/sprints/Sprint_4_Review.md
docs/sprints/Sprint_4_Architecture_Overview.md
docs/sprints/Sprint_4_Screenshots.md

docs/user-stories/US4.4_Sales_Pipeline_Dashboard.md
docs/user-stories/US4.5_Discovery_Call_Booking.md
docs/user-stories/US4.6_Discovery_Call_Management.md
docs/user-stories/US4.7_Opportunity_Tracking.md

docs/releases/Release_v4.0.0.md
```

---

# Known Limitations

The following features remain outside v4.0.0:

- Proposal generation
- Proposal tracking
- Client onboarding
- Advanced CRM search
- CRM pagination and filtering enhancements
- Email open tracking
- Email click tracking
- Email analytics
- Scheduled email workers
- Advanced reporting
- Calendar synchronisation
- Real-time WebSocket updates
- Task and reminder automation

These are candidates for future releases.

---

# Release Readiness

## Functional

- [x] Sprint 4 user stories completed
- [x] Discovery booking completed
- [x] Discovery management completed
- [x] Opportunity tracking completed
- [x] Opportunity pipeline completed
- [x] Revenue forecasting completed
- [x] Dashboard integration completed

## Technical

- [x] Frontend implementation completed
- [x] Backend implementation completed
- [x] API integration completed
- [x] Responsive layouts completed
- [x] Backend validation completed
- [x] Protected CRM routes completed

## Documentation

- [x] Sprint overview completed
- [x] Sprint review completed
- [x] Architecture documentation completed
- [x] User stories documented
- [x] Screenshot documentation completed
- [x] Release documentation completed

---

# Release Acceptance

The v4.0.0 release is considered complete when the following workflow operates successfully:

```text
Public Website
      ↓
Technology Review
      ↓
CRM Lead
      ↓
Discovery Call
      ↓
Completed Discovery
      ↓
Opportunity
      ↓
Pipeline
      ↓
Revenue Forecast
      ↓
Executive Dashboard
```

---

# Git Release

The release will be identified by the Git tag:

```text
v4.0.0
```

The tag should point to the final validated Sprint 4 commit on:

```text
sprint-4-sales-pipeline
```

---

# Release Commit

The release documentation is committed using:

```bash
git add docs/releases/Release_v4.0.0.md
git commit -m "docs(release): add v4.0.0 release documentation"
```

---

# Git Tag

Create the annotated release tag:

```bash
git tag -a v4.0.0 -m "Release v4.0.0 - Sales Pipeline and Workflow Automation"
```

Push the release tag:

```bash
git push origin v4.0.0
```

---

# GitHub Release

GitHub Release title:

```text
v4.0.0 — Sales Pipeline & Workflow Automation
```

GitHub Release should be created from:

```text
v4.0.0
```

The GitHub release description should summarise the major Sprint 4 features and link back to this release documentation.

---

# Post-Release Roadmap

Following v4.0.0, the planned product progression is:

```text
v4.0.0
Sprint 4 — Sales Pipeline & Workflow Automation
        ↓
v5.0.0
Sprint 5 — Proposal Management
        ↓
v6.0.0
Sprint 6 — Client Onboarding
        ↓
v7.0.0
Sprint 7 — Marketing Automation & Analytics
```

---

# Final Release Status

```text
v4.0.0
```

**Status: ✅ Ready for GitHub Release**

Sprint 4 is formally complete and ready to be tagged and released.

---

## Release Owner

Victora Software Technology

## Release Area

CRM — Sales Pipeline & Workflow Automation

## Release Version

v4.0.0
