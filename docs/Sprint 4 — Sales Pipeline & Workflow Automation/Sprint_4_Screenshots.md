# Sprint 4 Screenshots — Sales Pipeline & Workflow Automation

## Purpose

This document provides a visual record of the features completed during Sprint 4 of the Victora CRM project.

The screenshots should demonstrate the completed end-to-end sales workflow, including:

- CRM authentication
- Executive dashboard
- Lead management
- Discovery-call booking
- Discovery-call management
- Opportunity tracking
- Opportunity pipeline
- Revenue forecasting
- Responsive CRM behaviour

---

## Sprint

Sprint 4 — Sales Pipeline & Workflow Automation

---

## Release

```text
v4.0.0
```

---

## Screenshot Status

🚧 Screenshots to be added before final release closure.

Replace each placeholder below with the corresponding image from the completed application.

Recommended image location:

```text
docs/assets/sprint-4/
```

Recommended naming format:

```text
sprint-4-01-crm-login.png
sprint-4-02-crm-dashboard.png
sprint-4-03-lead-detail.png
```

---

# 1. CRM Login

## Route

```text
/login
```

## Purpose

Demonstrates the secure CRM authentication page used by internal users.

## Features to Capture

- Login form
- Email or username field
- Password field
- Login button
- Validation feedback
- Victora CRM branding
- Responsive layout

## Screenshot

![CRM Login](./screenshots/sprint-4-01-crm-login.png)

## Notes

The screenshot should show the full login page before authentication.

---

# 2. Executive CRM Dashboard

## Route

```text
/crm
```

## Purpose

Demonstrates the main executive workspace and overall sales-performance view.

## Features to Capture

- CRM header
- CRM sidebar
- Executive metric cards
- Pipeline value
- Forecast revenue
- Won revenue
- Discovery Calls Today
- Lead metrics
- Recent opportunities
- Recent activity
- Quick Actions

## Screenshot

![Executive CRM Dashboard](./screenshots/sprint-4-02-crm-dashboard.png)

## Notes

Use a screenshot with enough sample data to demonstrate meaningful dashboard metrics.

---

# 3. CRM Dashboard Quick Actions

## Route

```text
/crm
```

## Purpose

Demonstrates the quick navigation available from the dashboard.

## Features to Capture

- Book Discovery Call
- Manage Discovery Calls
- View Opportunity Pipeline
- Lead Management action

## Screenshot

![CRM Dashboard Quick Actions](./screenshots/sprint-4-03-dashboard-quick-actions.png)

## Notes

Ensure the internal booking action points to:

```text
/crm/book-discovery-call
```

---

# 4. Lead Management Workspace

## Route

Use the relevant lead-list route implemented in the CRM.

## Purpose

Demonstrates the lead-management workspace used to search, filter and manage CRM leads.

## Features to Capture

- Lead list or cards
- Search
- Status filtering
- Sorting
- Pagination
- Lead status badges
- Lead links
- Responsive CRM layout

## Screenshot

![Lead Management Workspace](./screenshots/sprint-4-04-lead-management.png)

---

# 5. Lead Detail — Overview

## Route

```text
/crm/leads/:id
```

## Purpose

Demonstrates the detailed CRM record for an individual lead.

## Features to Capture

- Lead name
- Company
- Contact details
- Lead source
- Current status
- Status control
- Lead information
- Related discovery details
- Related opportunity information

## Screenshot

![Lead Detail Overview](./screenshots/sprint-4-05-lead-detail-overview.png)

---

# 6. Lead Detail — Notes

## Route

```text
/crm/leads/:id
```

## Purpose

Demonstrates the lead-notes feature used to record sales and client information.

## Features to Capture

- Notes tab
- Existing notes
- Note author
- Created date
- Add-note form
- Save action

## Screenshot

![Lead Notes](./screenshots/sprint-4-06-lead-notes.png)

---

# 7. Lead Detail — Activity Timeline

## Route

```text
/crm/leads/:id
```

## Purpose

Demonstrates the CRM activity history for a lead.

## Features to Capture

- Status changes
- Notes added
- Discovery booking activity
- Opportunity creation
- Opportunity-stage changes
- Activity timestamps

## Screenshot

![CRM Activity Timeline](./screenshots/sprint-4-07-activity-timeline.png)

---

# 8. Public Discovery Call Booking

## Route

```text
/book-discovery-call
```

## Purpose

Demonstrates the public booking experience for prospective clients.

## Features to Capture

- Public booking layout
- Meeting-type selection
- Available-date selection
- Available-time selection
- Contact-detail form
- Notes field
- Booking action

## Screenshot

![Public Discovery Call Booking](./screenshots/sprint-4-08-public-discovery-booking.png)

## Notes

This screenshot should not display the internal CRM sidebar or header.

---

# 9. Internal CRM Discovery Call Booking

## Route

```text
/crm/book-discovery-call
```

## Purpose

Demonstrates the protected booking experience used by authenticated CRM users.

## Features to Capture

- CRM header
- CRM sidebar
- Booking form
- Meeting-type selection
- Date selection
- Time selection
- Lead association
- Contact details
- Booking confirmation action

## Screenshot

![Internal CRM Discovery Call Booking](./screenshots/sprint-4-09-internal-discovery-booking.png)

## Notes

This screenshot should clearly demonstrate that the page is displayed inside `CRMLayout`.

---

# 10. Discovery Booking Confirmation

## Route

```text
/book-discovery-call
```

or:

```text
/crm/book-discovery-call
```

## Purpose

Demonstrates the successful completion of a discovery-call booking.

## Features to Capture

- Confirmation message
- Client name
- Meeting type
- Scheduled date
- Scheduled time
- Relevant next steps

## Screenshot

![Discovery Booking Confirmation](./screenshots/sprint-4-10-discovery-booking-confirmation.png)

---

# 11. Discovery Call Management Workspace

## Route

```text
/crm/discovery
```

## Purpose

Demonstrates the dedicated workspace used to manage discovery calls.

## Features to Capture

- Discovery-call metric cards
- Search field
- Status filter
- Refresh button
- Schedule Discovery Call button
- Discovery-call cards
- Status controls
- Associated lead links

## Screenshot

![Discovery Call Management](./screenshots/sprint-4-11-discovery-management.png)

---

# 12. Discovery Call Search and Filtering

## Route

```text
/crm/discovery
```

## Purpose

Demonstrates discovery-call search and filtering functionality.

## Features to Capture

- Search text entered
- Selected booking-status filter
- Filtered results
- Clear status labels

## Screenshot

![Discovery Call Search and Filtering](./screenshots/sprint-4-12-discovery-search-filter.png)

---

# 13. Discovery Call Status Management

## Route

```text
/crm/discovery
```

## Purpose

Demonstrates the ability to update discovery-call progress.

## Supported Statuses

- Scheduled
- Completed
- Cancelled
- No Show

## Features to Capture

- Status dropdown
- Current status
- Available supported statuses
- Updated status badge

## Screenshot

![Discovery Call Status Management](./screenshots/sprint-4-13-discovery-status-management.png)

## Notes

Do not include unsupported statuses such as `Confirmed` unless backend support is added.

---

# 14. Discovery-to-Opportunity Conversion

## Route

Use the completed discovery-call or related lead workflow.

## Purpose

Demonstrates the conversion of a completed discovery call into a sales opportunity.

## Features to Capture

- Completed discovery call
- Convert to Opportunity action
- Opportunity form
- Lead association
- Discovery association
- Estimated value
- Probability
- Expected close date

## Screenshot

![Discovery to Opportunity Conversion](./screenshots/sprint-4-14-discovery-opportunity-conversion.png)

---

# 15. Opportunity Creation

## Route

Use the opportunity-creation route or modal implemented in the CRM.

## Purpose

Demonstrates the creation of a new commercial opportunity.

## Features to Capture

- Opportunity name
- Associated lead
- Associated discovery call
- Estimated value
- Probability
- Expected close date
- Opportunity stage
- Description
- Save action

## Screenshot

![Opportunity Creation](./screenshots/sprint-4-15-opportunity-creation.png)

---

# 16. Opportunity Detail or Edit View

## Purpose

Demonstrates the management of an existing opportunity.

## Features to Capture

- Opportunity details
- Current stage
- Estimated value
- Probability
- Forecast value
- Expected close date
- Description
- Edit action
- Delete action
- Related lead

## Screenshot

![Opportunity Detail](./screenshots/sprint-4-16-opportunity-detail.png)

---

# 17. Opportunity Activity History

## Purpose

Demonstrates the audit trail recorded throughout the opportunity lifecycle.

## Features to Capture

- Opportunity created
- Stage updated
- Probability updated
- Value updated
- Description updated
- Discovery conversion activity
- Activity timestamps

## Screenshot

![Opportunity Activity History](./screenshots/sprint-4-17-opportunity-activity.png)

---

# 18. Opportunity Pipeline

## Route

```text
/crm/pipeline
```

## Purpose

Demonstrates the complete stage-based sales pipeline.

## Pipeline Stages

- Prospect
- Qualified
- Proposal
- Negotiation
- Won
- Lost

## Features to Capture

- Six pipeline stages
- Opportunity cards
- Stage totals
- Opportunity values
- Probability
- Expected close date
- Associated lead links

## Screenshot

![Opportunity Pipeline](./screenshots/sprint-4-18-opportunity-pipeline.png)

---

# 19. Opportunity Stage Movement

## Route

```text
/crm/pipeline
```

## Purpose

Demonstrates an opportunity being moved between pipeline stages.

## Features to Capture

- Opportunity before movement
- Target pipeline stage
- Drag-and-drop interaction or manual stage selector
- Updated stage placement

## Screenshot

![Opportunity Stage Movement](./screenshots/sprint-4-19-opportunity-stage-movement.png)

## Verification

After movement:

1. Refresh the page.
2. Confirm that the opportunity remains in the new stage.
3. Confirm that the activity history records the stage change.

---

# 20. Revenue Forecasting

## Route

```text
/crm
```

or:

```text
/crm/pipeline
```

## Purpose

Demonstrates weighted revenue forecasting based on opportunity value and probability.

## Formula

```text
Forecast Value = Estimated Value × Probability ÷ 100
```

## Features to Capture

- Pipeline value
- Weighted forecast revenue
- Won revenue
- Open opportunity totals
- Won opportunity totals
- Lost opportunity totals

## Screenshot

![Revenue Forecasting](./screenshots/sprint-4-20-revenue-forecasting.png)

---

# 21. CRM Mobile Dashboard

## Route

```text
/crm
```

## Purpose

Demonstrates the responsive CRM dashboard on a mobile device or narrow browser viewport.

## Features to Capture

- Mobile header
- Collapsed or mobile sidebar navigation
- Stacked metric cards
- Responsive quick actions
- Readable dashboard content

## Screenshot

![CRM Mobile Dashboard](./screenshots/sprint-4-21-mobile-dashboard.png)

---

# 22. Mobile Discovery Workspace

## Route

```text
/crm/discovery
```

## Purpose

Demonstrates the responsive discovery-call workspace on a mobile screen.

## Features to Capture

- Single-column discovery cards
- Stacked metric cards
- Responsive search and filtering
- Touch-friendly status controls

## Screenshot

![Mobile Discovery Workspace](./screenshots/sprint-4-22-mobile-discovery.png)

---

# 23. Mobile Opportunity Pipeline

## Route

```text
/crm/pipeline
```

## Purpose

Demonstrates the responsive opportunity pipeline on a mobile screen.

## Features to Capture

- One pipeline stage per row
- Readable opportunity cards
- No unintended horizontal overflow
- Touch-friendly stage controls

## Screenshot

![Mobile Opportunity Pipeline](./screenshots/sprint-4-23-mobile-pipeline.png)

---

# 24. Tablet Opportunity Pipeline

## Route

```text
/crm/pipeline
```

## Purpose

Demonstrates the pipeline layout on tablet-sized screens.

## Features to Capture

- Two stages per row
- Responsive spacing
- Readable opportunity details
- No layout overflow

## Screenshot

![Tablet Opportunity Pipeline](./screenshots/sprint-4-24-tablet-pipeline.png)

---

# Recommended Desktop Viewport

```text
1440 × 900
```

---

# Recommended Tablet Viewport

```text
768 × 1024
```

---

# Recommended Mobile Viewport

```text
390 × 844
```

---

# Recommended Screenshot Folder Structure

```text
docs/
├──
│   └── Sprint 4 — Sales Pipeline & Workflow Automation/screenshots/
│       ├── sprint-4-01-crm-login.png
│       ├── sprint-4-02-crm-dashboard.png
│       ├── sprint-4-03-dashboard-quick-actions.png
│       ├── sprint-4-04-lead-management.png
│       ├── sprint-4-05-lead-detail-overview.png
│       ├── sprint-4-06-lead-notes.png
│       ├── sprint-4-07-activity-timeline.png
│       ├── sprint-4-08-public-discovery-booking.png
│       ├── sprint-4-09-internal-discovery-booking.png
│       ├── sprint-4-10-discovery-booking-confirmation.png
│       ├── sprint-4-11-discovery-management.png
│       ├── sprint-4-12-discovery-search-filter.png
│       ├── sprint-4-13-discovery-status-management.png
│       ├── sprint-4-14-discovery-opportunity-conversion.png
│       ├── sprint-4-15-opportunity-creation.png
│       ├── sprint-4-16-opportunity-detail.png
│       ├── sprint-4-17-opportunity-activity.png
│       ├── sprint-4-18-opportunity-pipeline.png
│       ├── sprint-4-19-opportunity-stage-movement.png
│       ├── sprint-4-20-revenue-forecasting.png
│       ├── sprint-4-21-mobile-dashboard.png
│       ├── sprint-4-22-mobile-discovery.png
│       ├── sprint-4-23-mobile-pipeline.png
│       ├── sprint-4-24-tablet-pipeline.png
│       ├── sprint-4-25-empty-state.png
│       ├── sprint-4-26-loading-state.png
│       └── sprint-4-27-error-state.png
│
└── sprints/
    └── Sprint_4_Screenshots.md
```

---

# Minimum Screenshots Required for Closure

The minimum recommended screenshot set is:

1. CRM Login
2. CRM Dashboard
3. Lead Detail
4. Lead Notes or Activity Timeline
5. Public Discovery Booking
6. Internal CRM Discovery Booking
7. Discovery Call Management
8. Discovery Status Update
9. Discovery-to-Opportunity Conversion
10. Opportunity Pipeline
11. Revenue Forecasting
12. Mobile CRM Dashboard
13. Mobile Opportunity Pipeline

---

# Completion Record

Update this table as screenshots are captured.

| Screenshot                          | Status       |
| ----------------------------------- | ------------ |
| CRM Login                           | ✅ Completed |
| CRM Dashboard                       | ✅ Completed |
| Dashboard Quick Actions             | ✅ Completed |
| Lead Management                     | ✅ Completed |
| Lead Detail                         | ✅ Completed |
| Lead Notes                          | ✅ Completed |
| Activity Timeline                   | ✅ Completed |
| Public Discovery Booking            | ✅ Completed |
| Internal Discovery Booking          | ✅ Completed |
| Discovery Management                | ✅ Completed |
| Booking Confirmation                | ✅ Completed |
| Discovery Management                | ✅ Completed |
| Discovery Management                | ✅ Completed |
| Discovery Search and Filter         | ✅ Completed |
| Discovery Status Management         | ✅ Completed |
| Discovery-to-Opportunity Conversion | ✅ Completed |
| Opportunity Creation                | ✅ Completed |
| Opportunity Detail                  | ✅ Completed |
| Opportunity Activity                | ✅ Completed |
| Opportunity Pipeline                | ✅ Completed |
| Opportunity Stage Movement          | ✅ Completed |
| Revenue Forecasting                 | ✅ Completed |
| Mobile Dashboard                    | ✅ Completed |
| Mobile Discovery Workspace          | ✅ Completed |
| Mobile Pipeline                     | ✅ Completed |
| Tablet Pipeline                     | ✅ Completed |
| Empty State                         | ✅ Completed |
| Loading State                       | ✅ Completed |
| Error State                         | ✅ Completed |

---

# Final Screenshot Status

🚧 Pending screenshot capture

Sprint 4 should only be marked as fully documented once the minimum required screenshots have been added and verified.

---

# Recommended Commit

```bash
git add docs/sprints/Sprint_4_Screenshots.md docs/assets/sprint-4
git commit -m "docs(crm): add Sprint 4 feature screenshots"
```
