from django.urls import path

from .views import (
    LeadCreateView,
    crm_dashboard,
)

urlpatterns = [
    path("leads/", LeadCreateView.as_view(), name="create-lead"),
    path("crm/dashboard/", crm_dashboard, name="crm-dashboard"),
]