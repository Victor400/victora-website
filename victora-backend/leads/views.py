from rest_framework import status
from rest_framework.response import Response
from rest_framework.decorators import api_view
from rest_framework.views import APIView

from .models import Lead
from .serializers import LeadSerializer
from .validators import validate_lead_submission


# -------------------------
# CRM DASHBOARD API
# -------------------------
@api_view(["GET"])
def crm_dashboard(request):
    leads = Lead.objects.all()

    data = {
        "total_leads": leads.count(),
        "new_leads": leads.filter(status="new").count(),
        "qualified_leads": leads.filter(status="qualified").count(),
        "won_leads": leads.filter(status="won").count(),
        "lost_leads": leads.filter(status="lost").count(),
        "leads": list(leads.values()),
    }

    return Response(data)


@api_view(["GET"])
def lead_detail(request, lead_id):
    try:
        lead = Lead.objects.get(id=lead_id)
    except Lead.DoesNotExist:
        return Response(
            {"success": False, "message": "Lead not found"},
            status=status.HTTP_404_NOT_FOUND,
        )

    return Response(
        {
            "success": True,
            "lead": LeadSerializer(lead).data,
        }
    )


# -------------------------
# CREATE LEAD API
# -------------------------
class LeadCreateView(APIView):
    def post(self, request):
        try:
            validate_lead_submission(request.data)
        except Exception as e:
            return Response(
                {
                    "success": False,
                    "message": str(e),
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        serializer = LeadSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()

            return Response(
                {
                    "success": True,
                    "message": "Lead submitted successfully",
                },
                status=status.HTTP_201_CREATED,
            )

        return Response(
            {
                "success": False,
                "errors": serializer.errors,
            },
            status=status.HTTP_400_BAD_REQUEST,
        )