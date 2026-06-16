from django.contrib import admin

from .models import Lead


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