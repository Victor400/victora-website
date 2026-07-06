from django.conf import settings
from django.core.mail import send_mail


# ==========================================================
# Technology Review Confirmation Email
# ==========================================================

def send_lead_confirmation_email(lead):
    subject = "We've Received Your Technology Review Request"

    message = f"""
Victora Software Technology
Software • QA • DevOps

Hello {lead.name},

Thank you for contacting Victora Software Technology.

We have successfully received your Technology Review request.

----------------------------------------
ENQUIRY SUMMARY
----------------------------------------

Name: {lead.name}
Company: {lead.company}
Service: {lead.service}
Timeline: {lead.timeline}
Budget: {lead.budget}

----------------------------------------
WHAT HAPPENS NEXT?
----------------------------------------

1. We review your enquiry.
2. We assess your technology requirements.
3. We contact you within 1 business day.
4. We arrange a discovery discussion if appropriate.

Thank you for choosing Victora Software Technology.

victora-tech.co.uk
"""

    send_mail(
        subject=subject,
        message=message,
        from_email=settings.DEFAULT_FROM_EMAIL,
        recipient_list=[lead.email],
        fail_silently=False,
    )


# ==========================================================
# Discovery Call Confirmation Email
# ==========================================================

def send_discovery_call_confirmation_email(booking):
    subject = "Your Discovery Call Has Been Confirmed"

    message = f"""
Victora Software Technology
Software • QA • DevOps

Hello {booking.lead.name},

Thank you for booking a Discovery Call with Victora Software Technology.

----------------------------------------
BOOKING DETAILS
----------------------------------------

Date:
{booking.scheduled_at.strftime("%d %B %Y")}

Time:
{booking.scheduled_at.strftime("%H:%M")}

Duration:
{booking.duration_minutes} Minutes

Meeting Type:
{booking.get_meeting_type_display()}

Timezone:
{booking.timezone}

Status:
{booking.get_status_display()}

----------------------------------------
PROJECT NOTES
----------------------------------------

{booking.notes or "No additional notes supplied."}

----------------------------------------
WHAT HAPPENS NEXT?
----------------------------------------

• We will review your enquiry.

• A consultant will prepare for the meeting.

• Meeting instructions will be sent before the appointment.

• Calendar invitations will be supported in a future release.

We look forward to speaking with you.

Victora Software Technology
Software • QA • DevOps
"""

    send_mail(
        subject=subject,
        message=message,
        from_email=settings.DEFAULT_FROM_EMAIL,
        recipient_list=[booking.lead.email],
        fail_silently=False,
    )


# ==========================================================
# Internal Discovery Call Notification
# ==========================================================

def send_internal_discovery_call_notification(booking):
    subject = f"New Discovery Call Booking - {booking.lead.name}"

    message = f"""
A new Discovery Call has been booked.

----------------------------------------
LEAD DETAILS
----------------------------------------

Name:
{booking.lead.name}

Email:
{booking.lead.email}

Company:
{booking.lead.company}

----------------------------------------
BOOKING DETAILS
----------------------------------------

Date:
{booking.scheduled_at.strftime("%d %B %Y")}

Time:
{booking.scheduled_at.strftime("%H:%M")}

Duration:
{booking.duration_minutes} Minutes

Meeting Type:
{booking.get_meeting_type_display()}

Status:
{booking.get_status_display()}

Timezone:
{booking.timezone}

----------------------------------------
PROJECT NOTES
----------------------------------------

{booking.notes or "No notes supplied."}

----------------------------------------
NEXT ACTION
----------------------------------------

Review the lead inside the CRM.

Prepare for the Discovery Call.

Update CRM status if required.

Victora CRM
"""

    send_mail(
        subject=subject,
        message=message,
        from_email=settings.DEFAULT_FROM_EMAIL,
        recipient_list=[settings.INTERNAL_NOTIFICATION_EMAIL],
        fail_silently=False,
    )