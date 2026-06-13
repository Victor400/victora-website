"""
Validation layer.

Future home for:
- Lead validation
- Business rules
- Qualification checks
"""


from rest_framework.exceptions import ValidationError


def validate_lead_submission(data):
    if not data.get("name"):
        raise ValidationError("Name is required")

    if not data.get("email"):
        raise ValidationError("Email is required")