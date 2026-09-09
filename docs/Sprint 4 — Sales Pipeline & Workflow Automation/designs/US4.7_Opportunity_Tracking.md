# US4.7 — Opportunity Tracking

## User Story

**As a** CRM user

**I want** to create, manage and track sales opportunities

**So that** I can monitor the progress of potential business, forecast revenue and successfully convert prospects into paying clients.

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

Opportunity Tracking is the core of Victora CRM's sales process. It enables the sales team to manage commercial opportunities from initial qualification through to closure while providing accurate revenue forecasting and pipeline visibility.

---

# Objectives

- Create opportunities
- Manage opportunity information
- Track sales progression
- Monitor pipeline value
- Forecast revenue
- Record opportunity activity
- Convert discovery calls into opportunities
- Improve sales visibility

---

# Functional Requirements

## Opportunity Management

CRM users can:

- Create opportunities
- View opportunities
- Edit opportunities
- Delete opportunities
- Track opportunity progress
- Manage expected close dates

---

## Opportunity Information

Each opportunity stores:

- Opportunity Name
- Associated Lead
- Associated Discovery Call
- Company
- Estimated Value
- Probability
- Expected Close Date
- Current Stage
- Description
- Date Created
- Last Updated

---

## Opportunity Stages

The CRM supports the following sales stages:

- Prospect
- Qualified
- Proposal
- Negotiation
- Won
- Lost

Users can move opportunities between stages as the sales process progresses.

---

## Discovery Integration

Completed discovery calls can be converted directly into opportunities.

The conversion automatically links:

- Lead
- Discovery Call
- Opportunity

This maintains a complete sales history while eliminating duplicate data entry.

---

## Opportunity Activity

Each opportunity records significant events including:

- Opportunity created
- Stage changes
- Probability updates
- Value updates
- Description updates
- Opportunity converted from discovery call

This provides a complete audit trail throughout the opportunity lifecycle.

---

## Probability Management

Each opportunity includes a probability percentage used to calculate forecast revenue.

Example:

| Stage       | Typical Probability |
| ----------- | ------------------: |
| Prospect    |                 10% |
| Qualified   |                 30% |
| Proposal    |                 60% |
| Negotiation |                 85% |
| Won         |                100% |
| Lost        |                  0% |

Probability values can be updated as opportunities progress.

---

# User Interface

The Opportunity Tracking module provides:

- Opportunity cards
- Opportunity detail view
- Stage selector
- Value display
- Probability controls
- Expected close date
- Activity history
- Lead links
- Discovery links

---

# Technical Implementation

## Frontend

Built using:

- React
- Tailwind CSS
- CRM Layout
- Protected Routes
- Opportunity Service
- Responsive components

---

## Backend

Implemented using:

- Django
- Django REST Framework

Supports:

- Opportunity CRUD
- Stage updates
- Probability updates
- Revenue calculations
- Activity logging
- Discovery conversion

---

# Navigation

Opportunity tracking integrates with:

- CRM Dashboard
- Discovery Calls
- Opportunity Pipeline
- Lead Detail

Primary workflow:

```text
Discovery Call
        ↓
Convert to Opportunity
        ↓
Opportunity Tracking
        ↓
Pipeline Management
```

---

# Revenue Forecasting

Revenue forecasts are calculated using:

```text
Forecast Revenue = Estimated Value × Probability ÷ 100
```

Forecasts update automatically when:

- Opportunity value changes
- Probability changes
- Opportunity stage changes

---

# Integration

Opportunity Tracking integrates with:

- Lead Management
- Discovery Call Booking
- Discovery Call Management
- Opportunity Pipeline
- Executive Dashboard
- Revenue Forecasting

---

# Responsive Design

Optimised for:

## Mobile

- Single-column cards
- Touch-friendly controls

## Tablet

- Two-column layouts
- Responsive forms

## Desktop

- Full management interface
- Multi-column layouts

---

# Error Handling

Includes:

- Loading states
- Empty states
- API validation
- Backend error handling
- Form validation
- Refresh support

---

# Acceptance Criteria

- CRM users can create opportunities.
- Opportunities can be edited and deleted.
- Opportunities are linked to CRM leads.
- Discovery calls can be converted into opportunities.
- Opportunity stages can be updated.
- Probability values update correctly.
- Revenue forecasts calculate accurately.
- Opportunity activity is recorded.
- Responsive across desktop, tablet and mobile devices.

---

# Dependencies

- CRM Authentication
- Lead Management
- Discovery Call Booking
- Discovery Call Management
- Opportunity Pipeline
- Executive Dashboard

---

# Outcome

Victora CRM now provides a complete Opportunity Tracking system that enables users to manage commercial opportunities throughout the sales lifecycle, monitor progress, forecast revenue and maintain complete visibility of client acquisition activities.

---

# Completion Summary

✅ Opportunity CRUD implemented

✅ Discovery-to-opportunity conversion completed

✅ Opportunity stage management completed

✅ Probability management completed

✅ Revenue forecasting integrated

✅ Opportunity activity logging completed

✅ Lead association completed

✅ Responsive design completed

---

# Sprint

Sprint 4

---

# Version

v0.4.0
