from django.urls import path

from .views import (
    LeadCreateView,
    crm_dashboard,
    lead_detail,
    lead_notes,
    update_note,
    update_lead_status,
    lead_status_history,
)

urlpatterns = [
    # Lead Capture
    path(
        "leads/",
        LeadCreateView.as_view(),
        name="create-lead",
    ),

    # CRM Dashboard
    path(
        "crm/dashboard/",
        crm_dashboard,
        name="crm-dashboard",
    ),

    # Lead Detail
    path(
        "crm/leads/<int:lead_id>/",
        lead_detail,
        name="lead-detail",
    ),

    # Lead Notes
    path(
        "crm/leads/<int:lead_id>/notes/",
        lead_notes,
        name="lead-notes",
    ),

    path(
        "crm/notes/<int:note_id>/",
        update_note,
        name="update-note",
    ),

    # Lead Status Workflow
    path(
        "crm/leads/<int:lead_id>/status/",
        update_lead_status,
        name="update-lead-status",
    ),

    path(
        "crm/leads/<int:lead_id>/status-history/",
        lead_status_history,
        name="lead-status-history",
    ),
]