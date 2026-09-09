from .activity_service import create_activity
from .models import CRMActivity, Opportunity


TRACKED_OPPORTUNITY_FIELDS = {
    "name": "Name",
    "stage": "Stage",
    "estimated_value": "Estimated Value",
    "probability": "Probability",
    "expected_close_date": "Expected Close Date",
    "description": "Description",
}


def _format_opportunity_value(opportunity, field_name, value):
    if value in [None, ""]:
        return "Not set"

    if field_name == "stage":
        return dict(Opportunity.Stage.choices).get(value, value)

    if field_name == "estimated_value":
        return f"£{value:,.2f}"

    if field_name == "probability":
        return f"{value}%"

    return str(value)


def build_opportunity_change_summary(opportunity, previous_values):
    changes = []

    for field_name, label in TRACKED_OPPORTUNITY_FIELDS.items():
        old_value = previous_values.get(field_name)
        new_value = getattr(opportunity, field_name)

        if old_value == new_value:
            continue

        old_display = _format_opportunity_value(
            opportunity,
            field_name,
            old_value,
        )

        new_display = _format_opportunity_value(
            opportunity,
            field_name,
            new_value,
        )

        changes.append(
            f"{label}: {old_display} → {new_display}"
        )

    return changes


def log_opportunity_created(opportunity, performed_by=None):
    description = (
        f"Opportunity: {opportunity.name}\n"
        f"Stage: {opportunity.get_stage_display()}\n"
        f"Estimated Value: £{opportunity.estimated_value:,.2f}\n"
        f"Probability: {opportunity.probability}%\n"
        f"Forecast Value: £{opportunity.forecast_value:,.2f}"
    )

    return create_activity(
        lead=opportunity.lead,
        activity_type=CRMActivity.ActivityType.OPPORTUNITY_CREATED,
        title="Opportunity Created",
        description=description,
        performed_by=performed_by,
    )


def log_opportunity_updated(
    opportunity,
    previous_values,
    performed_by=None,
):
    changes = build_opportunity_change_summary(
        opportunity=opportunity,
        previous_values=previous_values,
    )

    if not changes:
        return None

    old_stage = previous_values.get("stage")
    stage_changed = old_stage != opportunity.stage

    activity_type = (
        CRMActivity.ActivityType.OPPORTUNITY_STAGE_CHANGED
        if stage_changed
        else CRMActivity.ActivityType.OPPORTUNITY_UPDATED
    )

    title = (
        "Opportunity Stage Changed"
        if stage_changed
        else "Opportunity Updated"
    )

    if stage_changed:
        old_stage_display = dict(
            Opportunity.Stage.choices
        ).get(old_stage, old_stage)

        description = (
            f"Opportunity: {opportunity.name}\n"
            f"Stage: {old_stage_display} → "
            f"{opportunity.get_stage_display()}\n"
            f"Probability: "
            f"{previous_values.get('probability', 0)}% → "
            f"{opportunity.probability}%"
        )

        additional_changes = [
            change
            for change in changes
            if not change.startswith("Stage:")
            and not change.startswith("Probability:")
        ]

        if additional_changes:
            description += (
                "\nOther changes:\n"
                + "\n".join(additional_changes)
            )
    else:
        description = "\n".join(changes)

    return create_activity(
        lead=opportunity.lead,
        activity_type=activity_type,
        title=title,
        description=description,
        performed_by=performed_by,
    )


def log_opportunity_deleted(
    *,
    lead,
    opportunity_name,
    stage,
    estimated_value,
    performed_by=None,
):
    stage_display = dict(Opportunity.Stage.choices).get(stage, stage)

    description = (
        f"Opportunity: {opportunity_name}\n"
        f"Stage: {stage_display}\n"
        f"Estimated Value: £{estimated_value:,.2f}"
    )

    return create_activity(
        lead=lead,
        activity_type=CRMActivity.ActivityType.OPPORTUNITY_DELETED,
        title="Opportunity Deleted",
        description=description,
        performed_by=performed_by,
    )