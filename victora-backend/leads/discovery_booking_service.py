from django.db import transaction

from .activity_service import create_activity
from .email_service import (
    send_discovery_call_confirmation_email,
    send_internal_discovery_call_notification,
)
from .lead_service import find_or_create_lead_from_submission
from .models import (
    CRMActivity,
    EmailActivity,
    EmailLog,
    Lead,
    LeadStatusHistory,
)


def _get_performed_by(user):
    if user and user.is_authenticated:
        return user

    return None


def _build_booking_activity_description(booking):
    return (
        f"Meeting Type: {booking.get_meeting_type_display()}\n"
        f"Date: {booking.scheduled_at:%d %B %Y}\n"
        f"Time: {booking.scheduled_at:%H:%M}\n"
        f"Duration: {booking.duration_minutes} minutes\n"
        f"Status: {booking.get_status_display()}"
    )


def _build_booking_lead_data(
    *,
    name,
    email,
    company,
    notes,
):
    return {
        "name": name,
        "email": email,
        "company": company,
        "website": "",
        "service": Lead.Service.CONSULTANCY,
        "system_type": Lead.SystemType.NOT_SURE,
        "company_size": "",
        "system_maturity": "",
        "timeline": Lead.Timeline.NOT_SURE,
        "budget": Lead.Budget.NOT_SURE,
        "challenge": (
            notes
            or "Discovery call booked through the Victora website."
        ),
    }


def _update_lead_to_discovery_scheduled(
    *,
    lead,
    performed_by=None,
):
    if lead.status == Lead.Status.DISCOVERY_SCHEDULED:
        return False

    old_status = lead.status
    new_status = Lead.Status.DISCOVERY_SCHEDULED

    lead.status = new_status
    lead.save(
        update_fields=[
            "status",
            "updated_at",
        ]
    )

    LeadStatusHistory.objects.create(
        lead=lead,
        old_status=old_status,
        new_status=new_status,
        changed_by=performed_by,
    )

    old_status_display = dict(Lead.Status.choices).get(
        old_status,
        old_status,
    )

    new_status_display = dict(Lead.Status.choices).get(
        new_status,
        new_status,
    )

    create_activity(
        lead=lead,
        activity_type=CRMActivity.ActivityType.STATUS_CHANGED,
        title="Lead Status Automatically Updated",
        description=(
            f"Lead status changed from {old_status_display} "
            f"to {new_status_display} because a discovery call "
            "was booked."
        ),
        performed_by=performed_by,
    )

    return True


def _send_booking_notifications(booking):
    try:
        send_discovery_call_confirmation_email(booking)
        send_internal_discovery_call_notification(booking)

        create_activity(
            lead=booking.lead,
            activity_type=CRMActivity.ActivityType.EMAIL_SENT,
            title="Discovery Call Confirmation Sent",
            description=(
                "The customer confirmation and internal booking "
                "notification emails were sent successfully."
            ),
        )

        EmailLog.objects.create(
            lead=booking.lead,
            recipient=booking.lead.email,
            status=EmailLog.Status.SENT,
        )

        EmailActivity.objects.create(
            lead=booking.lead,
            email_type="discovery_call_confirmation",
            activity_type=EmailActivity.ActivityType.SENT,
        )

    except Exception as error:
        print(
            "Discovery call email notification failed: "
            f"{error}"
        )

        EmailLog.objects.create(
            lead=booking.lead,
            recipient=booking.lead.email,
            status=EmailLog.Status.FAILED,
        )


@transaction.atomic
def create_discovery_booking(
    *,
    serializer,
    user=None,
):
    performed_by = _get_performed_by(user)
    validated_data = serializer.validated_data

    supplied_lead = validated_data.get("lead")

    name = str(validated_data.pop("name", "")).strip()
    email = str(validated_data.pop("email", "")).strip().lower()
    company = str(validated_data.pop("company", "")).strip()

    # Reserved for a future Lead.phone model field.
    validated_data.pop("phone", None)

    notes = validated_data.get("notes", "")

    if supplied_lead:
        lead = supplied_lead
        lead_created = False
    else:
        lead_data = _build_booking_lead_data(
            name=name,
            email=email,
            company=company,
            notes=notes,
        )

        lead, lead_created = find_or_create_lead_from_submission(
            lead_data
        )

    if lead_created:
        create_activity(
            lead=lead,
            activity_type=CRMActivity.ActivityType.LEAD_CREATED,
            title="Lead Created from Discovery Booking",
            description=(
                "A new CRM lead was created automatically from "
                "the public discovery-call booking form."
            ),
            performed_by=performed_by,
        )

    booking = serializer.save(lead=lead)

    create_activity(
        lead=lead,
        activity_type=CRMActivity.ActivityType.DISCOVERY_CALL,
        title="Discovery Call Booked",
        description=_build_booking_activity_description(booking),
        performed_by=performed_by,
    )

    _update_lead_to_discovery_scheduled(
        lead=lead,
        performed_by=performed_by,
    )

    _send_booking_notifications(booking)

    return booking