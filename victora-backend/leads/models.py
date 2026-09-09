from django.db import models
from django.contrib.auth.models import User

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

    class SystemType(models.TextChoices):
        WEB_APP = "web_app", "Web Application"
        MOBILE_APP = "mobile_app", "Mobile Application"
        INTERNAL_SYSTEM = "internal_system", "Internal Business System"
        ECOMMERCE = "ecommerce", "E-commerce Platform"
        CLOUD = "cloud", "Cloud Infrastructure"
        QA_AUTOMATION = "qa_automation", "QA/Test Automation"
        NOT_SURE = "not_sure", "Not Sure"

    class CompanySize(models.TextChoices):
        ONE_TO_TEN = "1_10", "1–10"
        ELEVEN_TO_FIFTY = "11_50", "11–50"
        FIFTY_ONE_TO_250 = "51_250", "51–250"
        OVER_250 = "251_plus", "251+"

    class SystemMaturity(models.TextChoices):
        STARTUP = "startup", "New / Startup"
        GROWING = "growing", "Growing"
        ESTABLISHED = "established", "Established"
        LEGACY = "legacy", "Legacy System"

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
        QUALIFIED = "qualified", "Qualified"
        DISCOVERY_SCHEDULED = "discovery_scheduled", "Discovery Scheduled"
        FOLLOW_UP = "follow_up", "Follow-up"
        PROPOSAL_PENDING = "proposal_pending", "Proposal Pending"
        PROPOSAL_SENT = "proposal_sent", "Proposal Sent"
        WON = "won", "Won"
        LOST = "lost", "Lost"

    name = models.CharField(max_length=120)
    email = models.EmailField()
    company = models.CharField(max_length=150, blank=True)
    website = models.URLField(blank=True)

    service = models.CharField(
        max_length=50,
        choices=Service.choices,
    )

    system_type = models.CharField(
        max_length=50,
        choices=SystemType.choices,
        default=SystemType.NOT_SURE,
    )

    company_size = models.CharField(
        max_length=20,
        choices=CompanySize.choices,
        blank=True,
    )

    system_maturity = models.CharField(
        max_length=30,
        choices=SystemMaturity.choices,
        blank=True,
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


class LeadNote(models.Model):
    lead = models.ForeignKey(
        Lead,
        on_delete=models.CASCADE,
        related_name="notes",
    )

    note = models.TextField()

    created_at = models.DateTimeField(
        auto_now_add=True,
    )

    updated_at = models.DateTimeField(
        auto_now=True,
    )

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"Lead #{self.lead.id} Note #{self.id}"


class EmailLog(models.Model):
    class Status(models.TextChoices):
        SENT = "sent", "Sent"
        FAILED = "failed", "Failed"

    lead = models.ForeignKey(
        Lead,
        on_delete=models.CASCADE,
        related_name="emails",
    )

    email_type = models.CharField(
        max_length=50,
        default="lead_confirmation",
    )

    recipient = models.EmailField()

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
    )

    sent_at = models.DateTimeField(
        auto_now_add=True,
    )

    class Meta:
        ordering = ["-sent_at"]

    def __str__(self):
        return f"{self.email_type} - {self.recipient} - {self.status}"


class NurtureEmail(models.Model):
    class EmailType(models.TextChoices):
        WELCOME = "welcome", "Welcome Email"
        PROBLEM_AWARENESS = "problem_awareness", "Problem Awareness Email"
        AUTHORITY = "authority", "Authority Email"
        DISCOVERY_CALL = "discovery_call", "Discovery Call Invitation"

    class Status(models.TextChoices):
        SCHEDULED = "scheduled", "Scheduled"
        SENT = "sent", "Sent"
        SKIPPED = "skipped", "Skipped"
        FAILED = "failed", "Failed"

    lead = models.ForeignKey(
        Lead,
        on_delete=models.CASCADE,
        related_name="nurture_emails",
    )

    email_type = models.CharField(
        max_length=50,
        choices=EmailType.choices,
    )

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.SCHEDULED,
    )

    scheduled_for = models.DateTimeField()

    sent_at = models.DateTimeField(
        null=True,
        blank=True,
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
    )

    class Meta:
        ordering = ["scheduled_for"]

    def __str__(self):
        return f"{self.email_type} - {self.lead.email} - {self.status}"


class LeadUnsubscribe(models.Model):
    lead = models.OneToOneField(
        Lead,
        on_delete=models.CASCADE,
        related_name="unsubscribe",
    )

    unsubscribed = models.BooleanField(
        default=False,
    )

    unsubscribed_at = models.DateTimeField(
        null=True,
        blank=True,
    )

    reason = models.CharField(
        max_length=255,
        blank=True,
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
    )

    def __str__(self):
        return f"{self.lead.email} - unsubscribed: {self.unsubscribed}"

class EmailActivity(models.Model):

    class ActivityType(models.TextChoices):
        SENT = "sent", "Sent"
        OPENED = "opened", "Opened"
        CLICKED = "clicked", "Clicked"

    lead = models.ForeignKey(
        Lead,
        on_delete=models.CASCADE,
        related_name="email_activities",
    )

    email_type = models.CharField(
        max_length=50,
    )

    activity_type = models.CharField(
        max_length=20,
        choices=ActivityType.choices,
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
    )

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return (
            f"{self.lead.email} - "
            f"{self.activity_type}"
        )

class LeadStatusHistory(models.Model):
    lead = models.ForeignKey(
        Lead,
        on_delete=models.CASCADE,
        related_name="status_history",
    )

    old_status = models.CharField(
        max_length=50,
    )

    new_status = models.CharField(
        max_length=50,
    )

    changed_by = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
    )

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return (
            f"{self.lead.name}: "
            f"{self.old_status} → {self.new_status}"
        )
class CRMActivity(models.Model):

    class ActivityType(models.TextChoices):
        LEAD_CREATED = "lead_created", "Lead Created"
        NOTE_ADDED = "note_added", "Note Added"
        EMAIL_SENT = "email_sent", "Email Sent"
        STATUS_CHANGED = "status_changed", "Status Changed"

        DISCOVERY_CALL = "discovery_call", "Discovery Call"

        OPPORTUNITY_CREATED = (
            "opportunity_created",
            "Opportunity Created",
        )

        OPPORTUNITY_UPDATED = (
            "opportunity_updated",
            "Opportunity Updated",
        )

        OPPORTUNITY_STAGE_CHANGED = (
            "opportunity_stage_changed",
            "Opportunity Stage Changed",
        )

        OPPORTUNITY_DELETED = (
            "opportunity_deleted",
            "Opportunity Deleted",
        )

        PROPOSAL_SENT = "proposal_sent", "Proposal Sent"
        PROPOSAL_VIEWED = "proposal_viewed", "Proposal Viewed"
        TASK_CREATED = "task_created", "Task Created"

    lead = models.ForeignKey(
        Lead,
        on_delete=models.CASCADE,
        related_name="activities",
    )

    activity_type = models.CharField(
        max_length=50,
        choices=ActivityType.choices,
    )

    title = models.CharField(
        max_length=150,
    )

    description = models.TextField(
        blank=True,
    )

    performed_by = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
    )

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "CRM Activity"
        verbose_name_plural = "CRM Activities"

    def __str__(self):
        return f"{self.lead.email} - {self.title}"

class DiscoveryCall(models.Model):
    class Status(models.TextChoices):
        SCHEDULED = "scheduled", "Scheduled"
        COMPLETED = "completed", "Completed"
        CANCELLED = "cancelled", "Cancelled"
        NO_SHOW = "no_show", "No Show"

    class MeetingType(models.TextChoices):
        PHONE = "phone", "Phone"
        GOOGLE_MEET = "google_meet", "Google Meet"
        MICROSOFT_TEAMS = "microsoft_teams", "Microsoft Teams"
        ZOOM = "zoom", "Zoom"

    class CallOutcome(models.TextChoices):
        QUALIFIED = "qualified", "Qualified"
        NOT_QUALIFIED = "not_qualified", "Not Qualified"
        NEEDS_PROPOSAL = "needs_proposal", "Needs Proposal"
        FOLLOW_UP = "follow_up", "Follow Up"
        NO_SHOW = "no_show", "No Show"

    class NextStage(models.TextChoices):
        NONE = "none", "None"
        SEND_PROPOSAL = "send_proposal", "Send Proposal"
        FOLLOW_UP = "follow_up", "Follow Up"
        NURTURE = "nurture", "Nurture"
        CLOSE_LOST = "close_lost", "Close Lost"
        CONVERT_TO_OPPORTUNITY = (
            "convert_to_opportunity",
            "Convert to Opportunity",
        )

    lead = models.ForeignKey(
        Lead,
        on_delete=models.CASCADE,
        related_name="discovery_calls",
    )

    scheduled_at = models.DateTimeField()

    duration_minutes = models.PositiveIntegerField(default=30)

    meeting_type = models.CharField(
        max_length=30,
        choices=MeetingType.choices,
        default=MeetingType.PHONE,
    )

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.SCHEDULED,
    )

    notes = models.TextField(blank=True)

    call_outcome = models.CharField(
        max_length=30,
        choices=CallOutcome.choices,
        blank=True,
        default="",
    )

    summary = models.TextField(blank=True)

    follow_up_required = models.BooleanField(default=False)

    follow_up_date = models.DateField(
        null=True,
        blank=True,
    )

    follow_up_notes = models.TextField(blank=True)

    next_stage = models.CharField(
        max_length=40,
        choices=NextStage.choices,
        default=NextStage.NONE,
    )

    converted_to_opportunity = models.BooleanField(
        default=False,
    )

    opportunity = models.ForeignKey(
        "Opportunity",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="source_discovery_calls",
    )

    meeting_link = models.URLField(blank=True)

    timezone = models.CharField(
        max_length=64,
        default="Europe/London",
    )

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["scheduled_at"]
        verbose_name = "Discovery Call"
        verbose_name_plural = "Discovery Calls"

    def __str__(self):
        return f"{self.lead.name} - {self.scheduled_at:%d %b %Y %H:%M}"
    
class Opportunity(models.Model):
    class Stage(models.TextChoices):
        PROSPECT = "prospect", "Prospect"
        QUALIFIED = "qualified", "Qualified"
        PROPOSAL = "proposal", "Proposal"
        NEGOTIATION = "negotiation", "Negotiation"
        WON = "won", "Won"
        LOST = "lost", "Lost"

    lead = models.ForeignKey(
        Lead,
        on_delete=models.CASCADE,
        related_name="opportunities",
    )

    name = models.CharField(
        max_length=150,
    )

    stage = models.CharField(
        max_length=30,
        choices=Stage.choices,
        default=Stage.PROSPECT,
    )

    estimated_value = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        default=0,
    )

    probability = models.PositiveSmallIntegerField(
        default=0,
        help_text="Probability of closing, from 0 to 100.",
    )

    expected_close_date = models.DateField(
        null=True,
        blank=True,
    )

    description = models.TextField(
        blank=True,
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
    )

    updated_at = models.DateTimeField(
        auto_now=True,
    )

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Opportunity"
        verbose_name_plural = "Opportunities"

    @property
    def forecast_value(self):
        return self.estimated_value * self.probability / 100

    def __str__(self):
        return f"{self.name} - {self.lead.name}"