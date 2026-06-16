"""
Business logic layer.

Future home for:
- Lead scoring
- CRM integrations
- Notifications
- SaaS workflows
"""

"""
Business logic layer.
"""

from .models import Lead


FREE_EMAIL_DOMAINS = {
    "gmail.com",
    "yahoo.com",
    "hotmail.com",
    "outlook.com",
    "icloud.com",
}


def is_business_email(email):
    domain = email.split("@")[-1].lower()
    return domain not in FREE_EMAIL_DOMAINS


def calculate_lead_score(lead):
    score = 0

    if lead.website:
        score += 10

    if lead.email and is_business_email(lead.email):
        score += 10

    if lead.budget in {
        Lead.Budget.FIVE_TO_10K,
        Lead.Budget.TEN_TO_25K,
        Lead.Budget.TWENTY_FIVE_PLUS,
    }:
        score += 20

    if lead.timeline == Lead.Timeline.IMMEDIATE:
        score += 20

    if lead.company:
        score += 10

    if lead.service:
        score += 10

    if lead.challenge and len(lead.challenge.split()) >= 12:
        score += 10

    if lead.timeline:
        score += 10

    return min(score, 100)


def get_lead_temperature(score):
    if score <= 30:
        return Lead.LeadTemperature.COLD

    if score <= 60:
        return Lead.LeadTemperature.WARM

    return Lead.LeadTemperature.HOT


def get_lead_category(score):
    if score <= 30:
        return Lead.LeadCategory.LOW_PRIORITY

    if score <= 60:
        return Lead.LeadCategory.MEDIUM_PRIORITY

    if score <= 80:
        return Lead.LeadCategory.HIGH_PRIORITY

    return Lead.LeadCategory.QUALIFIED_OPPORTUNITY


def apply_lead_scoring(lead):
    score = calculate_lead_score(lead)

    lead.lead_score = score
    lead.lead_temperature = get_lead_temperature(score)
    lead.lead_category = get_lead_category(score)

    return lead