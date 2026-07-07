# US4.5.6 — Calendar Invite Support

## Status

Design / Architecture Only

Calendar invite generation is planned as a future enhancement. This story documents the intended approach without fully implementing ICS generation yet.

---

## Purpose

When a prospect books a discovery call, Victora should eventually send:

- Customer confirmation email
- Internal notification email
- Calendar invite attachment
- Google Calendar / Outlook compatible event details

---

## Future Architecture

```text
Discovery Call Booking
        │
        ▼
Booking Saved
        │
        ├── Customer Confirmation Email
        ├── Internal Notification Email
        └── Calendar Invite Attachment

```

## Proposed File Structure

```text
leads/
├── email_service.py
├── calendar_service.py
```

## Future Calendar Service Interface

```text
def generate_calendar_invite(discovery_call):
    """
    Generate an ICS calendar invite for a discovery call.

    Returns:
        tuple:
            filename
            content
            mimetype
    """
    pass
```

## Future Email Service Usage

```text
calendar_invite = generate_calendar_invite(booking)

send_discovery_call_confirmation_email(
    booking=booking,
    attachment=calendar_invite,
)
```

## ICS Requirements

The generated calendar invite should include:

- Event title
- Start datetime
- End datetime
- Meeting type
- Meeting link
- Lead name
- Lead email
- Company name
- Notes
- Timezone
- Unique event identifier
- Compatibility Requirements

### The invite should work with:

- Google Calendar
- Microsoft Outlook
- Apple Calendar
- Microsoft 365
- Future Implementation Notes

### Calendar invite generation should be handled in a dedicated service:

leads/calendar_service.py

### Email sending should remain inside:

- leads/email_service.py

This separation keeps email delivery and calendar generation independent.

### Out of Scope For This Story

- Full ICS generation
- Email attachment sending
- Google Calendar API integration
- Outlook / Microsoft Graph integration
- Calendar cancellation updates
- Calendar rescheduling updates

### Acceptance Criteria

- Calendar invite generation planned
- ICS attachment approach documented
- Google / Outlook compatibility noted
- Future email attachment workflow defined

```text
Commit:


```
