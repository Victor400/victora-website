# US2.7 – Lead Scoring Engine

## Status

✅ Completed

---

## User Story

As an administrator, I want leads to be automatically scored based on qualification data so that I can prioritise high-value opportunities and focus on prospects most likely to convert.

---

## Acceptance Criteria

| Acceptance Criteria                     | Status |
| --------------------------------------- | ------ |
| Lead score calculated between 0 and 100 | ✅     |
| Lead score stored in database           | ✅     |
| Lead temperature assigned automatically | ✅     |
| Lead category assigned automatically    | ✅     |
| Score visible in Django Admin           | ✅     |
| Temperature visible in Django Admin     | ✅     |
| Category visible in Django Admin        | ✅     |
| Score recalculates when lead is updated | ✅     |

---

## Business Rules

| Criteria                       | Score |
| ------------------------------ | ----- |
| Company website provided       | +10   |
| Business email provided        | +10   |
| Budget £5,000+                 | +20   |
| Immediate timeline             | +20   |
| Company identified             | +10   |
| Service selected               | +10   |
| Detailed challenge provided    | +10   |
| Consultation request submitted | +10   |

### Maximum Score

```text
100
```

---

## Lead Temperature Rules

| Score Range | Temperature |
| ----------- | ----------- |
| 0–30        | Cold        |
| 31–60       | Warm        |
| 61–100      | Hot         |

---

## Lead Category Rules

| Score Range | Category              |
| ----------- | --------------------- |
| 0–30        | Low Priority          |
| 31–60       | Medium Priority       |
| 61–80       | High Priority         |
| 81–100      | Qualified Opportunity |

---

## Database Changes

Added fields to Lead model:

```python
lead_score
lead_temperature
lead_category
```

Purpose:

- Support lead qualification
- Support lead prioritisation
- Support future CRM workflows
- Support sales pipeline automation

---

## Service Layer Implementation

Created scoring logic within:

```text
leads/services.py
```

Implemented:

### calculate_lead_score()

Calculates lead score based on qualification data.

### get_lead_temperature()

Assigns:

- Cold
- Warm
- Hot

### get_lead_category()

Assigns:

- Low Priority
- Medium Priority
- High Priority
- Qualified Opportunity

### apply_lead_scoring()

Applies all scoring logic to a lead record before saving.

---

## Automatic Recalculation

Lead scores are recalculated automatically whenever:

- New lead is created
- Existing lead is updated

Implementation:

```python
def save(self, *args, **kwargs):
    from .services import apply_lead_scoring

    apply_lead_scoring(self)
    super().save(*args, **kwargs)
```

---

## Django Admin Integration

Added to Admin Dashboard:

### List Display

- Lead Score
- Lead Temperature
- Lead Category

### Filters

- Temperature
- Category
- Status

### Read-Only Fields

- Lead Score
- Lead Temperature
- Lead Category

---

## Verification

Verified:

- Lead scores generated correctly
- Temperature assigned correctly
- Category assigned correctly
- Database stores values
- Admin dashboard displays values
- Score updates when lead changes

---

## Technical Outcome

The Lead Scoring Engine enables Victora Technology to:

- Prioritise opportunities
- Identify high-value prospects
- Improve lead management
- Support future CRM integration
- Support future automation workflows

---

## Evidence

Successfully created and updated leads with automatic score, temperature, and category assignment visible in Django Admin.

---

## Git Commits

### Lead Scoring Fields

```text
feat(leads): add lead temperature and category fields
```

### Scoring Service

```text
feat(leads): add lead scoring service
```

### Automatic Scoring

```text
feat(leads): calculate score when lead is saved
```

### Admin Dashboard Updates

```text
feat(admin): display lead scoring insights
```

---

## Next Story

```text
US2.8 – Lead Qualification Questions
```
