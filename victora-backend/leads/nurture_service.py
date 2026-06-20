from datetime import timedelta

from django.utils import timezone

from .models import NurtureEmail


DEFAULT_NURTURE_SCHEDULE = [
    (NurtureEmail.EmailType.WELCOME, 0),
    (NurtureEmail.EmailType.PROBLEM_AWARENESS, 2),
    (NurtureEmail.EmailType.AUTHORITY, 5),
    (NurtureEmail.EmailType.DISCOVERY_CALL, 7),
]


def create_nurture_sequence_for_lead(lead):
    now = timezone.now()

    nurture_emails = []

    for email_type, delay_days in DEFAULT_NURTURE_SCHEDULE:
        nurture_emails.append(
            NurtureEmail(
                lead=lead,
                email_type=email_type,
                scheduled_for=now + timedelta(days=delay_days),
            )
        )

    NurtureEmail.objects.bulk_create(nurture_emails)

    return nurture_emails