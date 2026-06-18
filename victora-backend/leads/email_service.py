from django.core.mail import send_mail
from django.conf import settings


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