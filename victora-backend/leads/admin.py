from django.contrib import admin
from .models import CRMActivity, LeadStatusHistory
from .models import DiscoveryCall
from .models import (
    EmailActivity,
    EmailLog,
    Lead,
    LeadNote,
    LeadUnsubscribe,
    NurtureEmail,
    DiscoveryCall,
    Opportunity,
)


@admin.register(Lead)
class LeadAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "email",
        "company",
        "system_type",
        "company_size",
        "service",
        "timeline",
        "budget",
        "lead_score",
        "lead_temperature",
        "lead_category",
        "status",
        "created_at",
    )

    list_editable = (
        "status",
    )

    list_filter = (
        "status",
        "service",
        "system_type",
        "company_size",
        "system_maturity",
        "timeline",
        "budget",
        "lead_temperature",
        "lead_category",
        "created_at",
    )

    search_fields = (
        "name",
        "email",
        "company",
        "challenge",
    )

    readonly_fields = (
        "lead_score",
        "lead_temperature",
        "lead_category",
        "created_at",
        "updated_at",
    )

    ordering = ("-created_at",)

    list_per_page = 25

    fieldsets = (
        (
            "Lead Contact Details",
            {
                "fields": (
                    "name",
                    "email",
                    "company",
                    "website",
                )
            },
        ),
        (
            "Qualification Information",
            {
                "fields": (
                    "system_type",
                    "company_size",
                    "system_maturity",
                )
            },
        ),
        (
            "Technology Review Details",
            {
                "fields": (
                    "service",
                    "timeline",
                    "budget",
                    "challenge",
                )
            },
        ),
        (
            "Lead Management",
            {
                "fields": (
                    "lead_score",
                    "lead_temperature",
                    "lead_category",
                    "status",
                )
            },
        ),
        (
            "System Information",
            {
                "fields": (
                    "created_at",
                    "updated_at",
                )
            },
        ),
    )


@admin.register(LeadNote)
class LeadNoteAdmin(admin.ModelAdmin):
    list_display = (
        "lead",
        "created_at",
        "updated_at",
    )

    search_fields = (
        "lead__name",
        "lead__email",
        "lead__company",
        "note",
    )

    list_filter = (
        "created_at",
        "updated_at",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
    )

    ordering = ("-created_at",)

    list_per_page = 25


@admin.register(EmailLog)
class EmailLogAdmin(admin.ModelAdmin):
    list_display = (
        "email_type",
        "recipient",
        "status",
        "sent_at",
    )

    list_filter = (
        "status",
        "email_type",
    )

    search_fields = (
        "recipient",
    )

    ordering = ("-sent_at",)


@admin.register(NurtureEmail)
class NurtureEmailAdmin(admin.ModelAdmin):
    list_display = (
        "lead",
        "email_type",
        "status",
        "scheduled_for",
        "sent_at",
        "created_at",
    )

    list_filter = (
        "email_type",
        "status",
        "scheduled_for",
    )

    search_fields = (
        "lead__name",
        "lead__email",
        "lead__company",
    )

    ordering = ("scheduled_for",)


@admin.register(LeadUnsubscribe)
class LeadUnsubscribeAdmin(admin.ModelAdmin):
    list_display = (
        "lead",
        "unsubscribed",
        "unsubscribed_at",
        "created_at",
    )

    list_filter = (
        "unsubscribed",
        "unsubscribed_at",
    )

    search_fields = (
        "lead__name",
        "lead__email",
        "reason",
    )


@admin.register(EmailActivity)
class EmailActivityAdmin(admin.ModelAdmin):
    list_display = (
        "lead",
        "email_type",
        "activity_type",
        "created_at",
    )

    list_filter = (
        "activity_type",
        "email_type",
        "created_at",
    )

    search_fields = (
        "lead__name",
        "lead__email",
        "lead__company",
        "email_type",
    )

    ordering = ("-created_at",)


@admin.register(LeadStatusHistory)
class LeadStatusHistoryAdmin(admin.ModelAdmin):
    list_display = (
        "lead",
        "old_status",
        "new_status",
        "changed_by",
        "created_at",
    )

    list_filter = (
        "old_status",
        "new_status",
        "created_at",
    )

    search_fields = (
        "lead__name",
        "lead__email",
        "lead__company",
    )

    ordering = ("-created_at",)

@admin.register(CRMActivity)
class CRMActivityAdmin(admin.ModelAdmin):
    list_display = (
        "lead",
        "activity_type",
        "title",
        "performed_by",
        "created_at",
    )

    list_filter = (
        "activity_type",
        "created_at",
    )

    search_fields = (
        "lead__name",
        "lead__email",
        "lead__company",
        "title",
        "description",
    )

    readonly_fields = (
        "created_at",
    )

    ordering = ("-created_at",)

    list_per_page = 25

@admin.register(DiscoveryCall)
class DiscoveryCallAdmin(admin.ModelAdmin):
    list_display = (
    "lead",
    "scheduled_at",
    "meeting_type",
    "status",
    "call_outcome",
    "follow_up_required",
    "next_stage",
)

list_filter = (
    "status",
    "meeting_type",
    "call_outcome",
    "follow_up_required",
    "next_stage",
    "scheduled_at",
)

fieldsets = (
    (
        "Booking Details",
        {
            "fields": (
                "lead",
                "scheduled_at",
                "duration_minutes",
                "meeting_type",
                "status",
                "meeting_link",
                "timezone",
                "notes",
            )
        },
    ),
    (
        "Call Management",
        {
            "fields": (
                "call_outcome",
                "summary",
                "follow_up_required",
                "follow_up_date",
                "follow_up_notes",
                "next_stage",
            )
        },
    ),
)

@admin.register(Opportunity)
class OpportunityAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "lead",
        "stage",
        "estimated_value",
        "probability",
        "forecast_value_display",
        "expected_close_date",
        "created_at",
    )

    list_filter = (
        "stage",
        "expected_close_date",
        "created_at",
    )

    search_fields = (
        "name",
        "lead__name",
        "lead__email",
        "lead__company",
    )

    readonly_fields = (
        "forecast_value_display",
        "created_at",
        "updated_at",
    )

    fieldsets = (
        (
            "Opportunity Details",
            {
                "fields": (
                    "lead",
                    "name",
                    "stage",
                    "description",
                ),
            },
        ),
        (
            "Revenue Forecast",
            {
                "fields": (
                    "estimated_value",
                    "probability",
                    "forecast_value_display",
                    "expected_close_date",
                ),
            },
        ),
        (
            "System Information",
            {
                "fields": (
                    "created_at",
                    "updated_at",
                ),
            },
        ),
    )

    @admin.display(description="Forecast Value")
    def forecast_value_display(self, obj):
        return f"£{obj.forecast_value:,.2f}"