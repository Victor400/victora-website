from .models import CRMActivity


def create_activity(
    *,
    lead,
    activity_type,
    title,
    description="",
    performed_by=None,
):
    """
    Create a CRM activity entry.
    """

    return CRMActivity.objects.create(
        lead=lead,
        activity_type=activity_type,
        title=title,
        description=description,
        performed_by=performed_by,
    )