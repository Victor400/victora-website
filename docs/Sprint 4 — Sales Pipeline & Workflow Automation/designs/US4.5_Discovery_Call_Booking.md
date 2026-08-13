# US4.5 — Discovery Call Booking

## User Story

**As a** prospective client or CRM user

**I want** to book a discovery call through the Victora platform

**So that** an initial consultation can be scheduled and the sales process can begin efficiently.

---

# Status

✅ Complete

---

# Priority

High

---

# Epic

Sprint 4 — Sales Pipeline & Workflow Automation

---

# Business Value

Discovery calls represent the first direct engagement with potential clients. This feature streamlines the booking process, automatically links meetings to CRM leads, and provides a seamless transition into the sales pipeline.

---

# Objectives

- Allow prospects to book discovery calls
- Allow CRM users to schedule discovery calls internally
- Associate bookings with CRM leads
- Capture booking details
- Improve client onboarding
- Create a consistent booking experience

---

# Functional Requirements

## Public Booking

Provide a public booking page accessible from the Victora website.

Route:

```text
/book-discovery-call
```

Used by prospective clients arriving through:

- Technology Review
- Website Call-to-Action
- Lead Magnet
- Marketing campaigns

---

## Internal CRM Booking

Provide an authenticated booking page for CRM users.

Route:

```text
/crm/book-discovery-call
```

Available through:

- CRM Dashboard
- Discovery Calls Workspace
- Quick Actions
- Lead Management

---

## Booking Information

Capture:

- Name
- Company
- Email
- Phone Number
- Preferred Date
- Preferred Time
- Meeting Type
- Additional Notes

---

## Meeting Types

Support:

- Discovery Call
- Technical Consultation
- Project Discussion
- Product Demonstration
- Follow-up Meeting

---

## Booking Workflow

```text
Client
     ↓
Book Discovery Call
     ↓
Availability Check
     ↓
Booking Created
     ↓
CRM Lead Linked
     ↓
Confirmation
     ↓
Discovery Workspace
```

---

# User Interface

The booking page provides:

- Responsive booking form
- Date picker
- Time selection
- Meeting type selection
- Contact details
- Notes field
- Booking confirmation
- Validation messages

---

# Technical Implementation

## Frontend

Built using:

- React
- Tailwind CSS
- CRM Layout (internal route)
- Responsive forms
- Service-layer API integration

---

## Backend

Implemented using:

- Django
- Django REST Framework

Handles:

- Booking creation
- Lead association
- Availability validation
- Booking retrieval
- Booking updates

---

# Navigation

## Public Route

```text
/book-discovery-call
```

Accessible without authentication.

---

## Protected Route

```text
/crm/book-discovery-call
```

Accessible only to authenticated CRM users.

---

# Integration

The booking feature integrates with:

- Technology Review
- Lead Management
- Discovery Call Workspace
- CRM Dashboard
- Opportunity Management

---

# Validation

The booking form validates:

- Required fields
- Email format
- Phone number
- Date selection
- Time selection
- Meeting type

---

# Acceptance Criteria

- Public users can book discovery calls.
- CRM users can create discovery calls internally.
- Booking information is saved successfully.
- Discovery calls are linked to CRM leads.
- Booking confirmation is displayed.
- Booking appears in the Discovery Call Management workspace.
- Public and CRM booking routes work independently.
- Responsive across desktop, tablet and mobile devices.

---

# Dependencies

- CRM Authentication
- Lead Management
- Discovery Call Management
- Dashboard
- CRM Navigation

---

# Outcome

Victora CRM now supports a complete discovery-call booking workflow for both prospective clients and internal sales staff, ensuring all bookings are captured, tracked and linked to the appropriate lead within the CRM.

---

# Completion Summary

✅ Public booking page implemented

✅ Internal CRM booking page implemented

✅ Lead association completed

✅ Booking validation completed

✅ Responsive booking interface completed

✅ CRM integration completed

✅ Discovery workspace integration completed

---

# Sprint

Sprint 4

---

# Version

v0.4.0
