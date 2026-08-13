# Sprint 4 Architecture Overview — Sales Pipeline & Workflow Automation

## Purpose

This document describes the technical architecture delivered during Sprint 4 of the Victora CRM project.

Sprint 4 extended the existing CRM foundation into a complete sales workflow platform supporting:

- Secure CRM access
- Role-based permissions
- Lead progression
- Discovery-call booking
- Discovery-call management
- Opportunity tracking
- Opportunity pipeline management
- CRM activity logging
- Revenue forecasting
- Executive dashboard reporting

---

## Architecture Goal

The Sprint 4 architecture was designed to create a clear and maintainable flow between the public website, CRM users, frontend services, backend APIs, and business data.

The system now supports the following end-to-end journey:

```text
Public Website
      ↓
Technology Review
      ↓
CRM Lead
      ↓
Discovery Call
      ↓
Opportunity
      ↓
Sales Pipeline
      ↓
Revenue Forecast
```

---

## High-Level System Architecture

```text
┌───────────────────────────────┐
│        Public Website         │
│                               │
│  Technology Review            │
│  Public Discovery Booking     │
└───────────────┬───────────────┘
                │
                │ HTTP API Requests
                ↓
┌───────────────────────────────┐
│       React Frontend          │
│                               │
│  Public Pages                 │
│  CRM Dashboard                │
│  Lead Detail                  │
│  Discovery Workspace          │
│  Internal Booking             │
│  Opportunity Pipeline         │
└───────────────┬───────────────┘
                │
                │ Service Layer
                ↓
┌───────────────────────────────┐
│       Django REST API         │
│                               │
│  Authentication               │
│  Lead APIs                    │
│  Discovery APIs               │
│  Opportunity APIs             │
│  Dashboard Metrics            │
│  Activity Logging             │
│  Revenue Forecasting          │
└───────────────┬───────────────┘
                │
                │ ORM
                ↓
┌───────────────────────────────┐
│          Database             │
│                               │
│  Users                        │
│  Leads                        │
│  Lead Notes                   │
│  Activities                   │
│  Discovery Calls              │
│  Opportunities                │
└───────────────────────────────┘
```

---

## Technology Stack

### Frontend

- React
- Vite
- Tailwind CSS
- JavaScript
- Manual pathname routing
- Fetch-based service integration

### Backend

- Python
- Django
- Django REST Framework
- Django ORM
- Session authentication
- CSRF protection

### Development Tools

- Git
- GitHub
- Browser developer tools
- Django Admin
- REST API testing tools

---

## Frontend Architecture

The frontend is divided into public website pages and protected CRM pages.

```text
Frontend
│
├── Public Website
│   ├── Home
│   ├── Technology Review
│   └── Public Discovery Booking
│
└── CRM Workspace
    ├── Dashboard
    ├── Lead Detail
    ├── Discovery Calls
    ├── Internal Discovery Booking
    └── Opportunity Pipeline
```

---

## Routing Architecture

The application does not use React Router.

Routes are resolved manually in `main.jsx` using:

```javascript
window.location.pathname;
```

Example routing structure:

```jsx
const path = window.location.pathname;

if (path === '/crm') {
  page = (
    <ProtectedRoute>
      <CRMLayout>
        <CRMDashboard />
      </CRMLayout>
    </ProtectedRoute>
  );
}
```

This approach keeps routing lightweight while preserving separate public and protected application areas.

---

## Public Routes

| Route                  | Purpose                       | Access |
| ---------------------- | ----------------------------- | ------ |
| `/`                    | Public marketing website      | Public |
| `/technology-review`   | Technology Review lead form   | Public |
| `/book-discovery-call` | Public discovery-call booking | Public |
| `/login`               | CRM authentication            | Public |

---

## Protected CRM Routes

| Route                      | Purpose                             |
| -------------------------- | ----------------------------------- |
| `/crm`                     | Executive CRM dashboard             |
| `/crm/leads/:id`           | Lead detail and workflow management |
| `/crm/discovery`           | Discovery-call management workspace |
| `/crm/book-discovery-call` | Internal discovery-call booking     |
| `/crm/pipeline`            | Opportunity pipeline                |

All CRM routes are wrapped with:

```jsx
<ProtectedRoute>
  <CRMLayout>...</CRMLayout>
</ProtectedRoute>
```

---

## CRM Layout Architecture

The CRM workspace uses a reusable layout component.

```text
CRMLayout
│
├── CRMHeader
├── CRMSidebar
└── Main Content
```

The layout provides:

- Consistent navigation
- Responsive sidebar behaviour
- CRM header
- Protected internal workspace
- Shared visual design
- Mobile and desktop support

---

## Public and Internal Booking Separation

Sprint 4 introduced separate booking routes for public users and CRM users.

### Public Booking

```text
/book-discovery-call
```

Purpose:

- Used by prospects
- Accessible without authentication
- Linked from public lead-generation journeys
- Does not display the CRM navigation layout

### Internal CRM Booking

```text
/crm/book-discovery-call
```

Purpose:

- Used by authenticated CRM users
- Displayed inside `CRMLayout`
- Accessible from CRM quick actions
- Used for internally scheduled discovery calls

This separation prevents public users from entering the protected CRM workspace while preserving a shared booking workflow.

---

## Frontend Service Layer

Frontend pages communicate with the backend through dedicated service modules.

```text
React Page
    ↓
Service Function
    ↓
Django REST API
    ↓
Database
```

Expected service responsibilities include:

### Lead Service

- Retrieve leads
- Retrieve lead details
- Update lead status
- Add lead notes
- Retrieve lead activities

### Discovery Call Service

- Create discovery bookings
- Retrieve discovery calls
- Update booking status
- Retrieve availability
- Convert discovery calls into opportunities

### Opportunity Service

- Create opportunities
- Retrieve opportunities
- Update opportunities
- Delete opportunities
- Update pipeline stages
- Retrieve revenue metrics

---

## Backend Architecture

The Django backend is responsible for:

- Authentication
- Permission control
- Input validation
- Data persistence
- Business rules
- Activity logging
- Forecast calculations
- API responses

High-level backend structure:

```text
Django Project
│
├── Authentication
├── Leads Application
├── Discovery Call Logic
├── Opportunity Logic
├── Dashboard Metrics
├── Serializers
├── API Views
├── URL Configuration
└── Database Models
```

---

## Authentication Architecture

CRM access uses Django session authentication.

Authentication flow:

```text
User submits login
       ↓
Django validates credentials
       ↓
Session created
       ↓
Frontend verifies session
       ↓
Protected CRM route displayed
```

Security features include:

- Session authentication
- Protected frontend routes
- Backend permission checks
- CSRF protection
- Secure logout
- Unauthorised-user redirection

---

## Role-Based Permission Architecture

Sprint 4 supports the following CRM roles:

- CRM Admin
- CRM Manager
- CRM Sales
- CRM Viewer

Role permissions provide the foundation for controlling:

- CRM access
- Lead updates
- Discovery management
- Opportunity updates
- Administrative functionality
- Read-only access

Permission enforcement should occur primarily on the backend, with the frontend using role information to control interface visibility.

---

## Lead Architecture

The lead module remains the starting point for CRM workflow management.

```text
Technology Review
       ↓
Lead Created
       ↓
Lead Detail
       ↓
Lead Status Updated
       ↓
Discovery Scheduled
```

Lead functionality includes:

- Lead creation
- Lead retrieval
- Lead status management
- Lead notes
- Lead activities
- Discovery association
- Opportunity association

---

## Lead Status Workflow

Supported lead stages include:

```text
New
 ↓
Qualified
 ↓
Discovery Scheduled
 ↓
Follow-up
 ↓
Proposal Pending
 ↓
Proposal Sent
 ↓
Won / Lost
```

Status changes create audit activity records to preserve workflow history.

---

## Activity Architecture

The CRM activity system records significant user and system actions.

Tracked activity includes:

- Lead created
- Lead status updated
- Lead note added
- Discovery call booked
- Discovery status updated
- Opportunity created
- Opportunity stage changed
- Opportunity value updated
- Discovery converted into opportunity

The activity architecture supports:

- Auditability
- Workflow visibility
- User accountability
- Historical reporting

---

## Discovery Call Architecture

Discovery calls connect leads to sales opportunities.

```text
Lead
  ↓
Discovery Booking
  ↓
Discovery Management
  ↓
Completed Discovery
  ↓
Opportunity Conversion
```

Discovery calls include:

- Client details
- Lead association
- Meeting type
- Scheduled date
- Scheduled time
- Status
- Notes
- Created timestamp

---

## Discovery Call Status Workflow

Supported backend-aligned statuses are:

```text
Scheduled
Completed
Cancelled
No Show
```

Frontend status options must remain aligned with backend validation.

Unsupported statuses should not be exposed in the user interface unless the backend is updated accordingly.

---

## Opportunity Architecture

Opportunities represent commercial sales prospects.

Each opportunity can be associated with:

- A lead
- A discovery call
- A company
- An estimated value
- A probability
- An expected close date
- A sales stage
- A description

Relationship flow:

```text
Lead
  ├── Discovery Call
  │        ↓
  └── Opportunity
           ↓
      Pipeline Stage
```

---

## Opportunity Lifecycle

Supported opportunity stages are:

```text
Prospect
   ↓
Qualified
   ↓
Proposal
   ↓
Negotiation
   ↓
Won / Lost
```

Stage updates are persisted through the backend and recorded in the activity history.

---

## Opportunity Pipeline Architecture

The opportunity pipeline is displayed as a stage-based board.

```text
Prospect | Qualified | Proposal | Negotiation | Won | Lost
```

Each stage contains opportunity cards showing information such as:

- Opportunity name
- Associated lead
- Estimated value
- Probability
- Expected close date

Pipeline features include:

- Drag-and-drop stage movement
- Manual stage selection
- Stage totals
- Opportunity totals
- Persistent updates
- Responsive layout

---

## Responsive Pipeline Design

The pipeline adapts to different screen sizes.

| Device        | Layout               |
| ------------- | -------------------- |
| Mobile        | One stage per row    |
| Tablet        | Two stages per row   |
| Desktop       | Three stages per row |
| Large desktop | Six stages across    |

This prevents horizontal overflow and keeps the pipeline usable on smaller devices.

---

## Revenue Forecasting Architecture

Revenue forecasting is calculated using opportunity value and probability.

```text
Forecast Revenue = Estimated Value × Probability ÷ 100
```

Example:

```text
Opportunity Value: £10,000
Probability: 60%

Forecast Revenue: £6,000
```

Metrics include:

- Total pipeline value
- Weighted forecast revenue
- Won revenue
- Open opportunity totals
- Won opportunity totals
- Lost opportunity totals

---

## Dashboard Architecture

The CRM dashboard aggregates data from:

- Leads
- Discovery calls
- Opportunities
- Activities
- Revenue calculations

```text
Lead Data ───────────────┐
Discovery Data ──────────┼──→ CRM Dashboard
Opportunity Data ────────┤
Activity Data ───────────┤
Forecast Calculations ───┘
```

Dashboard modules include:

- Executive metrics
- Lead metrics
- Opportunity metrics
- Pipeline health
- Recent opportunities
- Recent activity
- Discovery summary
- Quick actions

---

## Quick Action Architecture

CRM dashboard quick actions provide direct navigation to core workflows.

Examples:

| Action                    | Route                      |
| ------------------------- | -------------------------- |
| Book Discovery Call       | `/crm/book-discovery-call` |
| Manage Discovery Calls    | `/crm/discovery`           |
| View Opportunity Pipeline | `/crm/pipeline`            |
| Manage Leads              | CRM lead workspace         |

Internal CRM actions must use protected CRM routes rather than public website routes.

---

## Data Relationships

High-level entity relationships:

```text
User
 │
 ├── manages Lead
 │
 ├── manages Discovery Call
 │
 └── manages Opportunity

Lead
 │
 ├── has many Notes
 ├── has many Activities
 ├── has Discovery Calls
 └── has Opportunities

Discovery Call
 │
 ├── belongs to Lead
 └── may create Opportunity

Opportunity
 │
 ├── belongs to Lead
 ├── may belong to Discovery Call
 └── has many Activities
```

---

## API Responsibility Overview

### Authentication APIs

- Login
- Logout
- Current session
- User role information

### Lead APIs

- List leads
- Retrieve lead
- Update lead
- Update lead status
- Add notes
- Retrieve activities

### Discovery APIs

- Create booking
- Retrieve bookings
- Retrieve availability
- Update status
- Convert discovery into opportunity

### Opportunity APIs

- Create opportunity
- Retrieve opportunities
- Update opportunity
- Delete opportunity
- Update stage
- Retrieve metrics
- Retrieve forecast data

---

## Validation Architecture

Validation is applied at both frontend and backend levels.

### Frontend Validation

- Required fields
- Email format
- Date selection
- Time selection
- Numeric value validation
- User feedback

### Backend Validation

- Allowed status values
- Required relationships
- Permission checks
- Valid opportunity stages
- Numeric probability limits
- Date validation
- Data integrity

Backend validation remains the authoritative source of truth.

---

## Error Handling Architecture

The frontend supports:

- Loading states
- Empty states
- API error messages
- Validation feedback
- Refresh actions
- Failed update recovery

The backend supports:

- Structured error responses
- Input validation
- Authentication failures
- Permission errors
- Not-found responses
- Status validation

---

## Security Considerations

Sprint 4 architecture includes:

- Protected CRM routes
- Session-based authentication
- CSRF protection
- Backend permission enforcement
- Role-based access foundation
- Validated API requests
- Restricted internal routes
- Public and private booking separation

Sensitive business operations should never rely solely on frontend protection.

---

## Sprint 4 End-to-End Architecture Flow

```text
Prospect
   ↓
Public Website
   ↓
Technology Review
   ↓
Lead API
   ↓
CRM Lead
   ↓
Internal or Public Discovery Booking
   ↓
Discovery API
   ↓
Discovery Management
   ↓
Completed Discovery Call
   ↓
Opportunity Conversion
   ↓
Opportunity API
   ↓
Opportunity Pipeline
   ↓
Stage Progression
   ↓
Revenue Forecasting
   ↓
Executive Dashboard
```

---

## Architecture Benefits

The Sprint 4 architecture provides:

- Clear separation between public and internal workflows
- Reusable CRM layout
- Protected business functionality
- Structured service-layer API communication
- Traceable lead and opportunity activity
- Persistent pipeline management
- Revenue visibility
- Responsive CRM interfaces
- Expandable foundations for future automation

---

## Known Architectural Limitations

Current limitations include:

- Manual pathname routing
- Limited global state management
- No dedicated notification system
- No calendar integration
- No email integration
- No task-management module
- No proposal-generation module
- Limited reporting and analytics
- No real-time WebSocket updates

These limitations are suitable candidates for future sprints.

---

## Future Architecture Opportunities

Potential future improvements include:

- React Router
- Centralised application state
- CRM notification service
- Calendar integration
- Email integration
- Task and reminder engine
- Proposal-generation service
- File storage
- Reporting APIs
- Real-time dashboard updates
- Multi-tenant support
- Background job processing
- Cloud deployment architecture

---

## Architecture Outcome

Sprint 4 successfully established the technical foundation for a complete CRM sales process.

The architecture now connects:

- Public lead generation
- Lead management
- Discovery scheduling
- Discovery management
- Opportunity tracking
- Pipeline progression
- Activity history
- Revenue forecasting
- Executive reporting

This provides Victora Software Technology with a maintainable foundation for proposal generation, client onboarding, reporting, reminders, notifications, and advanced workflow automation.

---

## Sprint

Sprint 4

---

## Version

v0.4.0

---

## Final Architecture Status

✅ Public and protected workflows separated

✅ CRM routing structure implemented

✅ Discovery architecture completed

✅ Opportunity architecture completed

✅ Pipeline architecture completed

✅ Forecasting architecture completed

✅ Dashboard integration completed

✅ Sprint 4 architecture ready for closure
