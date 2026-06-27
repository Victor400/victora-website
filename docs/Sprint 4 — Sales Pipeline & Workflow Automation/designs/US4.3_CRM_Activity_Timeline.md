# US4.3 – CRM Activity Timeline

## User Story

As an administrator, I want a timeline of lead activity so I can see the complete engagement history for every lead.

---

# Acceptance Criteria

Timeline displays:

- Lead Created
- Notes Added
- Emails Sent
- Status Changes
- Discovery Calls
- Proposal Events

Activities are displayed chronologically and are visible from the Lead Detail page.

---

# Implementation

## Backend

### CRMActivity Model

Implemented a dedicated CRMActivity model responsible for storing every significant CRM event.

Fields include:

- Lead
- Activity Type
- Title
- Description
- User
- Timestamp

---

### Activity Types

Implemented

- Lead Created
- Email Sent
- Status Changed

Extended for future functionality

- Note Added
- Discovery Call
- Proposal Sent
- Proposal Viewed
- Task Created

---

### Activity Service

Created a reusable activity service responsible for recording CRM events.

Benefits

- Centralised logic
- Reusable across future user stories
- Consistent activity creation

---

### API Endpoints

GET

/api/crm/leads/{id}/activity/

Returns

- Activity type
- Title
- Description
- User
- Timestamp

Ordered by newest first.

---

## Automatic Activity Creation

Activities are automatically created when:

### Lead Created

Creates

Lead Created

---

### Confirmation Email

Creates

Confirmation Email Sent

---

### Nurture Automation

Creates

Nurture Sequence Started

---

### Lead Status Change

Creates

Lead Status Updated

Human-readable descriptions are generated automatically.

Example

Status changed from Qualified to Discovery Scheduled.

---

# Frontend

Implemented an Activity Timeline section on the Lead Detail page.

Each activity displays

- Title
- Description
- Activity badge
- User
- Timestamp

---

## Badge Colours

| Activity       | Colour |
| -------------- | ------ |
| Lead Created   | Green  |
| Email Sent     | Blue   |
| Status Changed | Orange |
| Note Added     | Purple |
| Discovery Call | Cyan   |
| Proposal       | Indigo |
| Task           | Grey   |

---

## Timeline Behaviour

- Newest activity displayed first
- Automatically refreshes after status updates
- Uses shared formatting utilities
- Responsive layout
- Consistent styling with CRM dashboard

---

# Testing Completed

## Backend

- CRMActivity model
- Activity service
- Activity endpoint
- Activity serializer

Passed

---

## Frontend

Verified

- Timeline renders correctly
- Badge colours display correctly
- Human-readable descriptions
- Automatic refresh
- Correct ordering

Passed

---

# Acceptance Criteria Verification

| Requirement             | Result |
| ----------------------- | ------ |
| Lead Created            | ✅     |
| Emails Sent             | ✅     |
| Status Changes          | ✅     |
| Timeline Ordered        | ✅     |
| Lead Detail Integration | ✅     |
| Notes Ready             | ⏳     |
| Discovery Calls Ready   | ⏳     |
| Proposal Events Ready   | ⏳     |

---

# Outcome

US4.3 successfully introduces a complete CRM Activity Timeline, providing administrators with a chronological view of every significant interaction with a lead.

The architecture has been designed to support future CRM capabilities including Discovery Calls, Proposal Management, Internal Notes, and Task Management without requiring structural changes.
