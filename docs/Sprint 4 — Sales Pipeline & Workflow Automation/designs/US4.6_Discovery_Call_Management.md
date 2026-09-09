# US4.6 — Discovery Call Management

## User Story

**As a** CRM user

**I want** to manage all scheduled discovery calls from a dedicated workspace

**So that** I can track bookings, monitor progress, update call statuses and efficiently move qualified prospects into the sales pipeline.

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

The Discovery Call Management module centralises all client discovery meetings, enabling the sales team to monitor appointments, manage their lifecycle and convert successful discussions into commercial opportunities.

This creates a structured bridge between lead generation and opportunity management.

---

# Objectives

- View all discovery calls
- Monitor booking activity
- Update booking statuses
- Search discovery calls
- Filter discovery calls
- View associated CRM leads
- Convert completed discovery calls into opportunities
- Improve sales workflow visibility

---

# Functional Requirements

## Discovery Workspace

A dedicated CRM workspace is available at:

```text
/crm/discovery
```

Only authenticated CRM users can access this page.

---

## Discovery Call Listing

Display:

- Client Name
- Company
- Email Address
- Phone Number
- Meeting Type
- Scheduled Date
- Scheduled Time
- Booking Status
- Assigned Lead
- Created Date

---

## Discovery Metrics

Display summary cards for:

- Total Discovery Calls
- Scheduled Calls
- Completed Calls
- Cancelled Calls
- No Shows

These metrics provide a quick overview of current discovery activity.

---

## Search

Allow CRM users to search discovery calls by:

- Client name
- Company
- Email address

Search results update dynamically.

---

## Filtering

Allow filtering by booking status:

- Scheduled
- Completed
- Cancelled
- No Show

Filtering can be combined with search functionality.

---

## Booking Status Management

CRM users can update the status of a discovery call.

Supported statuses:

- Scheduled
- Completed
- Cancelled
- No Show

Status updates are validated by the backend.

---

## Lead Integration

Each discovery call is linked to its associated CRM lead.

Users can navigate directly from a discovery call to the related Lead Detail page.

---

## Opportunity Conversion

Completed discovery calls can be converted into sales opportunities.

The conversion process automatically links:

- Lead
- Discovery Call
- Opportunity

This removes duplicate data entry and maintains CRM relationships.

---

# User Interface

The Discovery Call Management page includes:

- Executive summary cards
- Search bar
- Status filter
- Refresh button
- Schedule Discovery Call button
- Responsive discovery cards
- Status badges
- Lead links
- Action controls

---

# Technical Implementation

## Frontend

Built using:

- React
- Tailwind CSS
- CRM Layout
- Protected Routes
- Service-layer API integration
- Responsive card layout

---

## Backend

Implemented using:

- Django
- Django REST Framework

Supports:

- Discovery retrieval
- Status updates
- Search
- Filtering
- Opportunity conversion
- Lead association

---

# Navigation

Accessible from:

- CRM Dashboard
- CRM Sidebar
- Quick Actions
- Lead Detail
- Discovery Booking

Route:

```text
/crm/discovery
```

---

# Integration

The Discovery Call Management module integrates with:

- CRM Dashboard
- Lead Management
- Discovery Booking
- Opportunity Management
- Opportunity Pipeline
- Revenue Forecasting

---

# Responsive Design

Optimised for:

## Mobile

- Single-column cards
- Stacked metrics
- Touch-friendly controls

## Tablet

- Two-column layout
- Responsive filters

## Desktop

- Multi-column workspace
- Full management interface

---

# Error Handling

The page includes:

- Loading state
- Empty state
- API error handling
- Validation messages
- Refresh capability

---

# Acceptance Criteria

- Discovery calls are displayed successfully.
- CRM users can search discovery calls.
- CRM users can filter by booking status.
- Discovery call statuses can be updated.
- Discovery calls are linked to CRM leads.
- Completed discovery calls can be converted into opportunities.
- Metrics update automatically.
- Responsive across desktop, tablet and mobile devices.

---

# Dependencies

- CRM Authentication
- Lead Management
- Discovery Call Booking
- Opportunity Management
- Executive Dashboard

---

# Outcome

Victora CRM now provides a dedicated Discovery Call Management workspace that enables sales users to manage appointments, monitor discovery activity, update booking progress and transition qualified prospects into the opportunity pipeline through a structured sales workflow.

---

# Completion Summary

✅ Discovery workspace implemented

✅ Discovery metrics implemented

✅ Search functionality completed

✅ Status filtering completed

✅ Booking status management completed

✅ Lead association completed

✅ Discovery-to-opportunity conversion completed

✅ Responsive design completed

✅ Backend validation integrated

---

# Sprint

Sprint 4

---

# Version

v0.4.0
