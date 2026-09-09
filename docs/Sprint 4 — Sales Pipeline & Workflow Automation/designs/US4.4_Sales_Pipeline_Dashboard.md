# US4.4 — Sales Pipeline Dashboard

## User Story

**As a** CRM user

**I want** to view an executive dashboard showing the current health of the sales pipeline

**So that** I can monitor lead progression, discovery calls, opportunities, revenue forecasts and overall business performance from a single location.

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

The Sales Pipeline Dashboard provides real-time visibility into the commercial performance of Victora Software Technology by consolidating lead, opportunity and revenue data into a single executive workspace.

This enables faster decision-making, improved sales forecasting and better management of the client acquisition process.

---

# Objectives

- Display key CRM metrics
- Monitor lead progression
- Track opportunity performance
- Forecast future revenue
- Provide quick navigation to CRM modules
- Improve visibility of overall sales health

---

# Functional Requirements

## Executive Metrics

Display:

- Total Leads
- Total Opportunities
- Open Opportunities
- Pipeline Value
- Forecast Revenue
- Won Revenue
- Discovery Calls

---

## Lead Metrics

Display:

- New Leads
- Qualified Leads
- Discovery Scheduled
- Follow-up
- Proposal Pending
- Proposal Sent
- Won Leads
- Lost Leads

---

## Opportunity Metrics

Display:

- Open Opportunities
- Won Opportunities
- Lost Opportunities
- Pipeline Value
- Forecast Revenue
- Won Revenue

---

## Dashboard Components

The dashboard includes:

- Executive summary cards
- Pipeline health metrics
- Revenue summary
- Discovery summary
- Recent opportunities
- Recent CRM activity
- Quick Actions

---

## Quick Actions

Provide direct access to:

- Book Discovery Call
- Discovery Calls
- Opportunity Pipeline
- Lead Management

---

## Navigation

The dashboard is accessible through:

```text
/crm
```

Protected using CRM authentication.

---

# UI Features

- Responsive layout
- Glassmorphism design
- Metric cards
- Status badges
- Responsive grids
- Loading states
- Empty states
- Error handling

---

# Technical Implementation

## Frontend

- React
- Tailwind CSS
- CRM Layout
- ProtectedRoute
- Dashboard components
- Service-layer API integration

---

## Backend

Dashboard data is retrieved through Django REST Framework APIs.

Data includes:

- Leads
- Opportunities
- Discovery Calls
- Forecast calculations

---

# Dashboard Metrics

## Lead Summary

- Total Leads
- New Leads
- Qualified Leads
- Discovery Scheduled
- Proposal Pending
- Proposal Sent
- Won Leads
- Lost Leads

---

## Opportunity Summary

- Total Opportunities
- Open Opportunities
- Won Opportunities
- Lost Opportunities

---

## Revenue Summary

- Pipeline Value
- Forecast Revenue
- Won Revenue

Forecast calculation:

```text
Forecast Revenue = Opportunity Value × Probability ÷ 100
```

---

## Discovery Summary

Display:

- Discovery Calls Today
- Upcoming Discovery Calls

---

# Acceptance Criteria

- Executive dashboard loads successfully.
- Metrics are retrieved from the backend.
- Revenue calculations are accurate.
- Quick Actions navigate to the correct CRM modules.
- Dashboard updates after CRM changes.
- Responsive on desktop, tablet and mobile devices.
- Protected from unauthorised access.

---

# Dependencies

- Authentication
- Lead Management
- Discovery Calls
- Opportunity Management
- Revenue Forecasting

---

# Outcome

The Sales Pipeline Dashboard provides a single executive view of Victora CRM, allowing users to monitor sales performance, manage opportunities and track business growth from one central location.

---

# Completion Summary

✅ Executive dashboard implemented

✅ Lead metrics completed

✅ Opportunity metrics completed

✅ Revenue forecasting integrated

✅ Discovery summary implemented

✅ Quick Actions implemented

✅ Responsive design completed

✅ Protected CRM access completed

---

# Sprint

Sprint 4

---

# Version

v0.4.0
