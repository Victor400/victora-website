from django.urls import path
from decimal import Decimal

from .views import (
    AvailabilityView,
    DiscoveryCallListCreateView,
    LeadCreateView,
    OpportunityDetailView,
    OpportunityListCreateView,
    crm_dashboard,
    lead_activity_timeline,
    lead_detail,
    lead_discovery_calls,
    lead_list,
    lead_notes,
    lead_status_history,
    update_discovery_call_management,
    update_discovery_call_status,
    update_lead_status,
    update_note,
    opportunity_forecast,
)
from .views import convert_discovery_call_to_opportunity
urlpatterns = [
    # ----------------------------------------
    # Lead Management
    # ----------------------------------------
    path("leads/", LeadCreateView.as_view(), name="create-lead"),

    # ----------------------------------------
    # CRM Dashboard
    # ----------------------------------------
    path("crm/dashboard/", crm_dashboard, name="crm-dashboard"),

    # ----------------------------------------
    # Lead Details
    # ----------------------------------------
    path(
        "crm/leads/<int:lead_id>/",
        lead_detail,
        name="lead-detail",
    ),
    path(
    "crm/leads/",
    lead_list,
    name="lead-list",
),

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

    path(
        "crm/leads/<int:lead_id>/activity/",
        lead_activity_timeline,
        name="lead-activity-timeline",
    ),

   # ----------------------------------------
# Discovery Calls
# ----------------------------------------

path(
    "discovery-calls/",
    DiscoveryCallListCreateView.as_view(),
    name="discovery-call-list-create",
),

path(
    "discovery-calls/availability/",
    AvailabilityView.as_view(),
    name="discovery-call-availability",
),

path(
    "crm/leads/<int:lead_id>/discovery-calls/",
    lead_discovery_calls,
    name="lead-discovery-calls",
),

path(
    "discovery-calls/<int:booking_id>/status/",
    update_discovery_call_status,
    name="update-discovery-call-status",
),

path(
    "discovery-calls/<int:booking_id>/management/",
    update_discovery_call_management,
    name="update-discovery-call-management",
),

# ----------------------------------------
# Opportunities
# ----------------------------------------

path(
    "opportunities/",
    OpportunityListCreateView.as_view(),
    name="opportunity-list-create",
),

path(
    "opportunities/forecast/",
    opportunity_forecast,
    name="opportunity-forecast",
),

path(
    "opportunities/<int:pk>/",
    OpportunityDetailView.as_view(),
    name="opportunity-detail",
),
path(
    "crm/discovery-calls/<int:booking_id>/convert/",
    convert_discovery_call_to_opportunity,
    name="convert-discovery-call-to-opportunity",
),

]