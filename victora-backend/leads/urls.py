from django.urls import path

from .views import (
    LeadCreateView,
    crm_dashboard,
    lead_detail,
    lead_notes,
    update_note,
)

urlpatterns = [
    path("leads/", LeadCreateView.as_view(), name="create-lead"),
    path("crm/dashboard/", crm_dashboard, name="crm-dashboard"),
    path("crm/leads/<int:lead_id>/", lead_detail, name="lead-detail"),
    path("crm/leads/<int:lead_id>/notes/", lead_notes, name="lead-notes"),
    path("crm/notes/<int:note_id>/", update_note, name="update-note"),
]

