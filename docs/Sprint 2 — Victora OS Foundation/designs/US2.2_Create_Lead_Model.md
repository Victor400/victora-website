# US2.2 – Create Lead Model (Database Schema)

## Status

✅ Completed

---

## User Story

As a system administrator, I want lead information stored in a structured database so that prospects can be tracked, scored, reviewed, and managed throughout the sales process.

---

## Acceptance Criteria

| Acceptance Criteria                              | Status |
| ------------------------------------------------ | ------ |
| Lead model created                               | ✅     |
| Migrations run successfully                      | ✅     |
| Lead records can be saved in database            | ✅     |
| Status supports New, Reviewed, Contacted, Closed | ✅     |
| Lead model visible in Django Admin               | ✅     |

---

## Database Fields

| Field      | Type                      |
| ---------- | ------------------------- |
| name       | CharField                 |
| email      | EmailField                |
| company    | CharField                 |
| website    | URLField                  |
| service    | CharField                 |
| timeline   | CharField                 |
| budget     | CharField                 |
| challenge  | TextField                 |
| lead_score | PositiveSmallIntegerField |
| status     | CharField                 |
| created_at | DateTimeField             |
| updated_at | DateTimeField             |

---

## Service Options

- Software Quality & Testing
- DevOps & Cloud Delivery
- Web Development
- Digital Transformation
- Maintenance & Support
- Technology Consultancy
- Not Sure Yet

---

## Timeline Options

- Immediately
- 1–3 Months
- 3–6 Months
- 6+ Months
- Not Sure

---

## Budget Options

- Under £5,000
- £5,000–£10,000
- £10,000–£25,000
- £25,000+
- Not Sure

---

## Lead Status Options

| Status    |
| --------- |
| New       |
| Reviewed  |
| Contacted |
| Closed    |

---

## Migration Verification

Migration generated successfully:

```bash
python manage.py makemigrations
```

Migration applied successfully:

```bash
python manage.py migrate
```

---

## Django Admin Integration

Lead model registered within Django Admin.

Admin users can:

- View leads
- Search leads
- Filter leads
- Review qualification details
- Manage lead status

---

## Technical Outcome

The Lead model provides the foundation for:

- Lead Capture API
- Lead Qualification Workflow
- Lead Scoring Engine
- Status Management
- Admin Dashboard
- Future SaaS Expansion

---

## Git Commits

### Database Schema

```text
feat(leads): create technology review lead model
```

### Admin Registration

```text
feat(admin): register lead model in django admin
```

### Documentation

```text
docs(us2.2): add lead model documentation
```

---

## Next Story

US2.3 – Build Lead API Endpoint (/api/leads/)
