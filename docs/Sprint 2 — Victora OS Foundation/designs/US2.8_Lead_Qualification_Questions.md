# US2.8 – Lead Qualification Questions

## Status

✅ Completed

---

## User Story

As a prospect, I want to answer qualification questions so Victora Technology can better understand my needs.

---

## Acceptance Criteria

| Acceptance Criteria                                         | Status |
| ----------------------------------------------------------- | ------ |
| Company Name captured                                       | ✅     |
| Website URL captured                                        | ✅     |
| System Type captured                                        | ✅     |
| Biggest Challenge captured                                  | ✅     |
| Urgency captured                                            | ✅     |
| Required fields validate correctly                          | ✅     |
| Form cannot submit with missing required fields             | ✅     |
| Data is sent to the backend API                             | ✅     |
| Data is saved to the database                               | ✅     |
| Submitted qualification answers are visible in Django Admin | ✅     |

---

## Qualification Questions Implemented

### Company Information

- Company Name
- Company Website

### Service Information

- Primary Area of Interest

### System Type

Options:

- Web Application
- Mobile Application
- Internal Business System
- E-commerce Platform
- Cloud Infrastructure
- QA/Test Automation
- Not Sure

### Company Size

Options:

- 1–10 Employees
- 11–50 Employees
- 51–250 Employees
- 251+ Employees

### System Maturity

Options:

- New / Startup
- Growing
- Established
- Legacy System

### Project Qualification

- Timeline
- Budget
- Biggest Challenge

---

## Database Changes

Added new Lead model fields:

```python
system_type
company_size
system_maturity
```

These fields support:

- Lead qualification
- Lead scoring accuracy
- Opportunity prioritisation
- Future CRM workflows

---

## Frontend Enhancements

Technology Review Form updated with:

- System Type
- Company Size
- System Maturity

Validation ensures qualification data is captured before submission.

---

## Backend Integration

Qualification data flow:

Frontend Form
→ API Endpoint
→ Serializer Validation
→ Lead Model
→ Database
→ Django Admin

---

## Django Admin Enhancements

Added qualification data visibility.

### List Display

- System Type
- Company Size

### Filters

- System Type
- Company Size
- System Maturity

### Qualification Information Section

Displays:

- System Type
- Company Size
- System Maturity

---

## Verification

Verified:

- Qualification questions displayed correctly
- Validation working
- API accepts qualification data
- Database stores qualification data
- Django Admin displays qualification data
- Qualification data available for lead scoring

---

## Technical Outcome

Victora Technology can now collect richer prospect information to improve:

- Lead qualification
- Lead scoring
- Opportunity prioritisation
- Sales visibility
- Future CRM capabilities

---

## Evidence

Successfully submitted Technology Review requests containing qualification data and verified storage and visibility within Django Admin.

---

## Git Commits

### Backend Fields

feat(leads): add qualification question fields

### Frontend Questions

feat(frontend): add lead qualification questions

### Admin Dashboard

feat(admin): display qualification data

---

## Next Story

US2.9 – Lead Status Workflow
