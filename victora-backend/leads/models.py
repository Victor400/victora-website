from django.db import models


class Lead(models.Model):
    class Service(models.TextChoices):
        QA = "qa", "Software Quality & Testing"
        DEVOPS = "devops", "DevOps & Cloud Delivery"
        WEB_DEV = "web_dev", "Web Development"
        DIGITAL_TRANSFORMATION = "digital_transformation", "Digital Transformation"
        MAINTENANCE = "maintenance", "Maintenance & Support"
        CONSULTANCY = "consultancy", "Technology Consultancy"
        OTHER = "other", "Not Sure Yet"

    class Timeline(models.TextChoices):
        IMMEDIATE = "immediate", "Immediately"
        ONE_TO_THREE_MONTHS = "1_3_months", "1–3 Months"
        THREE_TO_SIX_MONTHS = "3_6_months", "3–6 Months"
        SIX_PLUS_MONTHS = "6_plus_months", "6+ Months"
        NOT_SURE = "not_sure", "Not Sure"

    class Budget(models.TextChoices):
        UNDER_5K = "under_5k", "Under £5,000"
        FIVE_TO_10K = "5_10k", "£5,000–£10,000"
        TEN_TO_25K = "10_25k", "£10,000–£25,000"
        TWENTY_FIVE_PLUS = "25k_plus", "£25,000+"
        NOT_SURE = "not_sure", "Not Sure"

    class LeadTemperature(models.TextChoices):
        COLD = "cold", "Cold"
        WARM = "warm", "Warm"
        HOT = "hot", "Hot"

    class LeadCategory(models.TextChoices):
        LOW_PRIORITY = "low_priority", "Low Priority"
        MEDIUM_PRIORITY = "medium_priority", "Medium Priority"
        HIGH_PRIORITY = "high_priority", "High Priority"
        QUALIFIED_OPPORTUNITY = (
            "qualified_opportunity",
            "Qualified Opportunity",
        )

    class Status(models.TextChoices):
        NEW = "new", "New"
        REVIEWED = "reviewed", "Reviewed"
        CONTACTED = "contacted", "Contacted"
        CLOSED = "closed", "Closed"

    name = models.CharField(max_length=120)
    email = models.EmailField()
    company = models.CharField(max_length=150, blank=True)
    website = models.URLField(blank=True)

    service = models.CharField(
        max_length=50,
        choices=Service.choices,
    )

    timeline = models.CharField(
        max_length=50,
        choices=Timeline.choices,
    )

    budget = models.CharField(
        max_length=50,
        choices=Budget.choices,
    )

    challenge = models.TextField()

    lead_score = models.PositiveSmallIntegerField(default=0)

    lead_temperature = models.CharField(
        max_length=20,
        choices=LeadTemperature.choices,
        default=LeadTemperature.COLD,
    )

    lead_category = models.CharField(
        max_length=40,
        choices=LeadCategory.choices,
        default=LeadCategory.LOW_PRIORITY,
    )

    status = models.CharField(
        max_length=30,
        choices=Status.choices,
        default=Status.NEW,
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]

    def save(self, *args, **kwargs):
        from .services import apply_lead_scoring

        apply_lead_scoring(self)
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.name} - {self.email}"