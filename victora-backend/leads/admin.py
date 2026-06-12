from django.contrib import admin

from .models import Lead


@admin.register(Lead)
class LeadAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "email",
        "company",
        "service",
        "timeline",
        "budget",
        "lead_score",
        "status",
        "created_at",
    )
    list_filter = (
        "service",
        "timeline",
        "budget",
        "status",
        "created_at",
    )
    search_fields = (
        "name",
        "email",
        "company",
        "challenge",
    )
    readonly_fields = (
        "created_at",
        "updated_at",
    )