from .activity_service import create_activity
from .models import CRMActivity, Lead, LeadStatusHistory


TRACKED_DISCOVERY_CALL_FIELDS = {
    "status": "Status",
    "call_outcome": "Outcome",
    "summary": "Summary",
    "follow_up_required": "Follow-up Required",
    "follow_up_date": "Follow-up Date",
    "next_stage": "Next Stage",
}


DISCOVERY_OUTCOME_TO_LEAD_STATUS = {
    "qualified": Lead.Status.QUALIFIED,
    "needs_proposal": Lead.Status.PROPOSAL_PENDING,
    "follow_up": Lead.Status.FOLLOW_UP,
    "not_qualified": Lead.Status.LOST,
    "no_show": Lead.Status.DISCOVERY_SCHEDULED,
}


def _format_value(discovery_call, field_name, value):
    if value in [None, ""]:
        return "Not set"

    if field_name == "status":
        return dict(discovery_call.Status.choices).get(value, value)

    if field_name == "call_outcome":
        return dict(discovery_call.CallOutcome.choices).get(value, value)

    if field_name == "next_stage":
        return dict(discovery_call.NextStage.choices).get(value, value)

    if field_name == "follow_up_required":
        return "Yes" if value else "No"

    return str(value)


def _format_lead_status(value):
    return dict(Lead.Status.choices).get(value, value)


def build_discovery_call_change_summary(discovery_call, previous_values):
    changes = []

    for field_name, label in TRACKED_DISCOVERY_CALL_FIELDS.items():
        old_value = previous_values.get(field_name)
        new_value = getattr(discovery_call, field_name)

        if old_value == new_value:
            continue

        old_display = _format_value(discovery_call, field_name, old_value)
        new_display = _format_value(discovery_call, field_name, new_value)

        changes.append(f"{label}: {old_display} → {new_display}")

    return changes


def log_discovery_call_update(discovery_call, previous_values, performed_by=None):
    changes = build_discovery_call_change_summary(
        discovery_call=discovery_call,
        previous_values=previous_values,
    )

    if not changes:
        return None

    description = "\n".join(changes)

    return create_activity(
        lead=discovery_call.lead,
        activity_type=CRMActivity.ActivityType.DISCOVERY_CALL,
        title="Discovery Call Updated",
        description=description,
        performed_by=performed_by,
    )


def update_lead_status_from_discovery_call(discovery_call, performed_by=None):
    outcome = discovery_call.call_outcome

    if not outcome:
        return None

    new_status = DISCOVERY_OUTCOME_TO_LEAD_STATUS.get(outcome)

    if not new_status:
        return None

    lead = discovery_call.lead
    old_status = lead.status

    if old_status == new_status:
        return lead

    lead.status = new_status
    lead.save()

    LeadStatusHistory.objects.create(
        lead=lead,
        old_status=old_status,
        new_status=new_status,
        changed_by=performed_by,
    )

    create_activity(
        lead=lead,
        activity_type=CRMActivity.ActivityType.STATUS_CHANGED,
        title="Lead Status Automatically Updated",
        description=(
            "Lead status automatically changed from "
            f"{_format_lead_status(old_status)} to "
            f"{_format_lead_status(new_status)} based on discovery call outcome."
        ),
        performed_by=performed_by,
    )

    return lead