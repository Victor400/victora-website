from .models import LeadStatusHistory
from .activity_service import create_activity
from .models import CRMActivity


def apply_lead_scoring(lead):
    score = 0

    if lead.timeline == "immediate":
        score += 30
    elif lead.timeline == "1_3_months":
        score += 20
    elif lead.timeline == "3_6_months":
        score += 10

    if lead.budget == "25k_plus":
        score += 30
    elif lead.budget == "10_25k":
        score += 20
    elif lead.budget == "5_10k":
        score += 10

    if lead.system_maturity in ["growing", "established", "legacy"]:
        score += 20

    if lead.company_size in ["11_50", "51_250", "251_plus"]:
        score += 20

    lead.lead_score = min(score, 100)

    if lead.lead_score >= 70:
        lead.lead_temperature = "hot"
        lead.lead_category = "qualified_opportunity"
    elif lead.lead_score >= 40:
        lead.lead_temperature = "warm"
        lead.lead_category = "medium_priority"
    else:
        lead.lead_temperature = "cold"
        lead.lead_category = "low_priority"


def change_lead_status(lead, new_status, changed_by=None):
    """
    Update a lead's status and automatically record status history and activity.
    """

    if lead.status == new_status:
        return lead

    old_status = lead.status
    old_label = lead.get_status_display()

    lead.status = new_status
    lead.save(update_fields=["status", "updated_at"])

    new_label = lead.get_status_display()

    LeadStatusHistory.objects.create(
        lead=lead,
        old_status=old_status,
        new_status=new_status,
        changed_by=changed_by,
    )

    create_activity(
        lead=lead,
        activity_type=CRMActivity.ActivityType.STATUS_CHANGED,
        title="Lead Status Updated",
        description=f"Status changed from {old_label} to {new_label}.",
        performed_by=changed_by,
    )

    return lead
