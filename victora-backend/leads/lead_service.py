from django.db import transaction

from .models import Lead


@transaction.atomic
def find_or_create_lead_from_submission(data):
    email = str(data.get("email", "")).strip().lower()

    if not email:
        raise ValueError("Email address is required.")

    defaults = {
        "name": str(data.get("name", "")).strip(),
        "company": str(data.get("company", "")).strip(),
        "website": str(data.get("website", "")).strip(),
        "service": data.get("service"),
        "system_type": data.get(
            "system_type",
            Lead.SystemType.NOT_SURE,
        ),
        "company_size": data.get("company_size", ""),
        "system_maturity": data.get("system_maturity", ""),
        "timeline": data.get("timeline"),
        "budget": data.get("budget"),
        "challenge": str(data.get("challenge", "")).strip(),
    }

    lead = Lead.objects.filter(email__iexact=email).first()
    created = lead is None

    if created:
        lead = Lead.objects.create(
            email=email,
            **defaults,
        )

        return lead, True

    fields_to_update = []

    for field_name, new_value in defaults.items():
        if new_value in [None, ""]:
            continue

        if getattr(lead, field_name) != new_value:
            setattr(lead, field_name, new_value)
            fields_to_update.append(field_name)

    if lead.email != email:
        lead.email = email
        fields_to_update.append("email")

    if fields_to_update:
        lead.save(update_fields=[*fields_to_update, "updated_at"])

    return lead, False