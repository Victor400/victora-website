from .activity_service import create_activity
from .models import CRMActivity


TRACKED_DISCOVERY_CALL_FIELDS = {
    "status": "Status",
    "call_outcome": "Outcome",
    "summary": "Summary",
    "follow_up_required": "Follow-up Required",
    "follow_up_date": "Follow-up Date",
    "next_stage": "Next Stage",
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