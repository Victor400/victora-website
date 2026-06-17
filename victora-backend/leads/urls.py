from django.urls import path

from .views import (
    LeadCreateView,
    crm_dashboard,
    lead_detail,
)

urlpatterns = [
    path("leads/", LeadCreateView.as_view(), name="create-lead"),
    path("crm/dashboard/", crm_dashboard, name="crm-dashboard"),
    path("crm/leads/<int:lead_id>/", lead_detail, name="lead-detail"),
]