import logging
from datetime import timedelta
from decimal import Decimal

from django.conf import settings
from django.db import transaction
from django.utils import timezone

from rest_framework import generics, status
from rest_framework.authentication import SessionAuthentication
from rest_framework.decorators import (
    api_view,
    authentication_classes,
    permission_classes,
)
from rest_framework.exceptions import PermissionDenied
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .activity_service import create_activity
from .discovery_call_service import (
    log_discovery_call_update,
    update_lead_status_from_discovery_call,
)
from .email_service import (
    send_discovery_call_confirmation_email,
    send_internal_discovery_call_notification,
    send_lead_confirmation_email,
)
from .lead_service import find_or_create_lead_from_submission
from .models import (
    CRMActivity,
    DiscoveryCall,
    EmailActivity,
    EmailLog,
    Lead,
    LeadNote,
    LeadStatusHistory,
    Opportunity,
)
from .nurture_service import create_nurture_sequence_for_lead
from .opportunity_activity_service import (
    log_opportunity_created,
    log_opportunity_deleted,
    log_opportunity_updated,
)
from .serializers import (
    CRMActivitySerializer,
    DiscoveryCallSerializer,
    LeadNoteSerializer,
    LeadSerializer,
    LeadStatusHistorySerializer,
    OpportunitySerializer,
)
from .services import change_lead_status
from .validators import validate_lead_submission


logger = logging.getLogger(__name__)


# ==========================================================
# Authentication
# ==========================================================

class CsrfExemptSessionAuthentication(SessionAuthentication):
    def enforce_csrf(self, request):
        return


# ==========================================================
# Discovery Call Email Notifications
# ==========================================================


def _send_discovery_call_notifications(booking):
    """
    Send customer confirmation and internal notification emails
    independently after a discovery booking has been committed.

    Email delivery and CRM bookkeeping failures are handled
    independently so one failure does not prevent other work.
    """

    notifications = [
        (
            "discovery_call_confirmation",
            booking.lead.email,
            send_discovery_call_confirmation_email,
        ),
        (
            "internal_discovery_call_notification",
            settings.INTERNAL_NOTIFICATION_EMAIL,
            send_internal_discovery_call_notification,
        ),
    ]

    customer_email_sent = False

    for email_type, recipient, send_email in notifications:
        try:
            send_email(booking)

        except Exception:
            logger.exception(
                "%s failed for discovery booking %s",
                email_type,
                booking.pk,
            )

            try:
                EmailLog.objects.create(
                    lead=booking.lead,
                    email_type=email_type,
                    recipient=recipient,
                    status=EmailLog.Status.FAILED,
                )
            except Exception:
                logger.exception(
                    "Failed to create failed EmailLog for %s "
                    "on discovery booking %s",
                    email_type,
                    booking.pk,
                )

            continue

        try:
            EmailLog.objects.create(
                lead=booking.lead,
                email_type=email_type,
                recipient=recipient,
                status=EmailLog.Status.SENT,
            )
        except Exception:
            logger.exception(
                "Failed to create successful EmailLog for %s "
                "on discovery booking %s",
                email_type,
                booking.pk,
            )

        if email_type == "discovery_call_confirmation":
            customer_email_sent = True

    if customer_email_sent:
        try:
            create_activity(
                lead=booking.lead,
                activity_type=CRMActivity.ActivityType.EMAIL_SENT,
                title="Discovery Call Confirmation Sent",
                description=(
                    "The customer confirmation email was sent successfully."
                ),
            )
        except Exception:
            logger.exception(
                "Failed to create CRM activity for discovery "
                "confirmation email on booking %s",
                booking.pk,
            )

        try:
            EmailActivity.objects.create(
                lead=booking.lead,
                email_type="discovery_call_confirmation",
                activity_type=EmailActivity.ActivityType.SENT,
            )
        except Exception:
            logger.exception(
                "Failed to create EmailActivity for discovery "
                "confirmation email on booking %s",
                booking.pk,
            )


OPPORTUNITY_STAGE_TO_LEAD_STATUS = {
    Opportunity.Stage.PROSPECT: Lead.Status.NEW,
    Opportunity.Stage.QUALIFIED: Lead.Status.QUALIFIED,
    Opportunity.Stage.PROPOSAL: Lead.Status.PROPOSAL_PENDING,
    Opportunity.Stage.NEGOTIATION: Lead.Status.PROPOSAL_SENT,
    Opportunity.Stage.WON: Lead.Status.WON,
    Opportunity.Stage.LOST: Lead.Status.LOST,
}


# ==========================================================
# CRM Dashboard
# ==========================================================

@api_view(["GET"])
@authentication_classes([SessionAuthentication])
@permission_classes([IsAuthenticated])
def crm_dashboard(request):
    today = timezone.localdate()
    month_start = today.replace(day=1)

    leads = Lead.objects.all()
    opportunities = Opportunity.objects.select_related("lead").all()
    discovery_calls = DiscoveryCall.objects.select_related("lead").all()
    activities = CRMActivity.objects.select_related(
        "lead",
        "performed_by",
    ).all()

    pipeline = {}

    for status_value, status_label in Lead.Status.choices:
        stage_leads = leads.filter(status=status_value)

        pipeline[status_value] = {
            "label": status_label,
            "count": stage_leads.count(),
        }

    total_leads = leads.count()
    won_leads = leads.filter(status=Lead.Status.WON).count()

    conversion_rate = 0

    if total_leads:
        conversion_rate = round(
            (won_leads / total_leads) * 100,
            1,
        )

    open_opportunities = opportunities.exclude(
        stage__in=[
            Opportunity.Stage.WON,
            Opportunity.Stage.LOST,
        ]
    )

    won_opportunities = opportunities.filter(
        stage=Opportunity.Stage.WON,
    )

    pipeline_value = sum(
        (
            opportunity.estimated_value
            for opportunity in open_opportunities
        ),
        Decimal("0.00"),
    )

    forecast_value = sum(
        (
            opportunity.forecast_value
            for opportunity in open_opportunities
        ),
        Decimal("0.00"),
    )

    won_revenue = sum(
        (
            opportunity.estimated_value
            for opportunity in won_opportunities
        ),
        Decimal("0.00"),
    )

    discovery_calls_today = discovery_calls.filter(
        scheduled_at__date=today,
        status=DiscoveryCall.Status.SCHEDULED,
    )

    upcoming_discovery_calls = discovery_calls.filter(
        scheduled_at__date__gte=today,
        status=DiscoveryCall.Status.SCHEDULED,
    ).order_by("scheduled_at")[:5]

    recent_opportunities = opportunities.order_by(
        "-updated_at"
    )[:5]

    recent_activities = activities.order_by(
        "-created_at"
    )[:8]

    won_this_month = won_opportunities.filter(
        updated_at__date__gte=month_start,
    )

    won_this_month_value = sum(
        (
            opportunity.estimated_value
            for opportunity in won_this_month
        ),
        Decimal("0.00"),
    )

    return Response(
        {
            "summary": {
                "total_leads": total_leads,
                "new_leads": leads.filter(
                    status=Lead.Status.NEW,
                ).count(),
                "qualified_leads": leads.filter(
                    status=Lead.Status.QUALIFIED,
                ).count(),
                "hot_leads": leads.filter(
                    lead_temperature=Lead.LeadTemperature.HOT,
                ).count(),
                "conversion_rate": conversion_rate,
                "discovery_calls_today": discovery_calls_today.count(),
                "open_opportunities": open_opportunities.count(),
                "pipeline_value": f"{pipeline_value:.2f}",
                "forecast_value": f"{forecast_value:.2f}",
                "won_revenue": f"{won_revenue:.2f}",
                "won_this_month": f"{won_this_month_value:.2f}",
            },
            "pipeline": pipeline,
            "upcoming_discovery_calls": [
                {
                    "id": booking.id,
                    "lead_id": booking.lead_id,
                    "lead_name": booking.lead.name,
                    "lead_email": booking.lead.email,
                    "scheduled_at": booking.scheduled_at,
                    "meeting_type": booking.meeting_type,
                    "meeting_type_display": (
                        booking.get_meeting_type_display()
                    ),
                    "status": booking.status,
                }
                for booking in upcoming_discovery_calls
            ],
            "recent_opportunities": OpportunitySerializer(
                recent_opportunities,
                many=True,
            ).data,
            "recent_activities": CRMActivitySerializer(
                recent_activities,
                many=True,
            ).data,
            "leads": LeadSerializer(
                leads.order_by("-created_at")[:10],
                many=True,
            ).data,
        }
    )


# ==========================================================
# Lead Management
# ==========================================================

@api_view(["GET"])
@authentication_classes([CsrfExemptSessionAuthentication])
@permission_classes([IsAuthenticated])
def lead_list(request):
    """
    Retrieve CRM leads with optional search and filtering.

    Supported query parameters:
    - search: Search by name, email or company.
    - status: Filter by lead status.
    - lead_category: Filter by lead category.
    - lead_temperature: Filter by lead temperature.
    """

    from django.db.models import Q

    leads = Lead.objects.all()

    search = request.query_params.get("search", "").strip()
    lead_status = request.query_params.get("status", "").strip()
    lead_category = request.query_params.get(
        "lead_category",
        "",
    ).strip()
    lead_temperature = request.query_params.get(
        "lead_temperature",
        "",
    ).strip()

    if search:
        leads = leads.filter(
            Q(name__icontains=search)
            | Q(email__icontains=search)
            | Q(company__icontains=search)
        )

    if lead_status:
        leads = leads.filter(status=lead_status)

    if lead_category:
        leads = leads.filter(lead_category=lead_category)

    if lead_temperature:
        leads = leads.filter(lead_temperature=lead_temperature)

    leads = leads.order_by("-created_at")

    return Response(
        {
            "success": True,
            "count": leads.count(),
            "leads": LeadSerializer(
                leads,
                many=True,
            ).data,
        }
    )


@api_view(["GET"])
@authentication_classes([SessionAuthentication])
@permission_classes([IsAuthenticated])
def lead_detail(request, lead_id):
    try:
        lead = Lead.objects.get(id=lead_id)
    except Lead.DoesNotExist:
        return Response(
            {
                "success": False,
                "message": "Lead not found",
            },
            status=status.HTTP_404_NOT_FOUND,
        )

    return Response(
        {
            "success": True,
            "lead": LeadSerializer(lead).data,
        }
    )


@api_view(["GET", "POST"])
@authentication_classes([CsrfExemptSessionAuthentication])
@permission_classes([IsAuthenticated])
def lead_notes(request, lead_id):
    try:
        lead = Lead.objects.get(id=lead_id)
    except Lead.DoesNotExist:
        return Response(
            {
                "success": False,
                "message": "Lead not found",
            },
            status=status.HTTP_404_NOT_FOUND,
        )

    if request.method == "GET":
        notes = LeadNote.objects.filter(lead=lead)
        serializer = LeadNoteSerializer(notes, many=True)

        return Response(
            {
                "success": True,
                "notes": serializer.data,
            }
        )

    serializer = LeadNoteSerializer(
        data={
            "lead": lead.id,
            "note": request.data.get("note"),
        }
    )

    if serializer.is_valid():
        note = serializer.save()

        create_activity(
            lead=lead,
            activity_type=CRMActivity.ActivityType.NOTE_ADDED,
            title="Note Added",
            description=note.note,
            performed_by=(
                request.user
                if request.user.is_authenticated
                else None
            ),
        )

        return Response(
            {
                "success": True,
                "note": serializer.data,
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


@api_view(["PUT"])
@authentication_classes([CsrfExemptSessionAuthentication])
@permission_classes([IsAuthenticated])
def update_note(request, note_id):
    try:
        note = LeadNote.objects.get(id=note_id)
    except LeadNote.DoesNotExist:
        return Response(
            {
                "success": False,
                "message": "Note not found",
            },
            status=status.HTTP_404_NOT_FOUND,
        )

    serializer = LeadNoteSerializer(
        note,
        data=request.data,
        partial=True,
    )

    if serializer.is_valid():
        serializer.save()

        return Response(
            {
                "success": True,
                "note": serializer.data,
            }
        )

    return Response(
        {
            "success": False,
            "errors": serializer.errors,
        },
        status=status.HTTP_400_BAD_REQUEST,
    )


class LeadCreateView(APIView):
    authentication_classes = [CsrfExemptSessionAuthentication]

    def post(self, request):
        try:
            validate_lead_submission(request.data)
        except Exception as error:
            return Response(
                {
                    "success": False,
                    "message": str(error),
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        serializer = LeadSerializer(data=request.data)

        if not serializer.is_valid():
            return Response(
                {
                    "success": False,
                    "errors": serializer.errors,
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        lead, created = find_or_create_lead_from_submission(
            serializer.validated_data
        )

        if created:
            create_activity(
                lead=lead,
                activity_type=CRMActivity.ActivityType.LEAD_CREATED,
                title="Lead Created",
                description="Technology Review submitted via the website.",
            )
        else:
            create_activity(
                lead=lead,
                activity_type=CRMActivity.ActivityType.LEAD_CREATED,
                title="Lead Updated",
                description=(
                    "Existing lead matched by email and updated "
                    "from a new Technology Review submission."
                ),
            )

        try:
            send_lead_confirmation_email(lead)

            create_activity(
                lead=lead,
                activity_type=CRMActivity.ActivityType.EMAIL_SENT,
                title="Confirmation Email Sent",
                description="Lead confirmation email sent successfully.",
            )

            EmailLog.objects.create(
                lead=lead,
                recipient=lead.email,
                status=EmailLog.Status.SENT,
            )

            EmailActivity.objects.create(
                lead=lead,
                email_type="lead_confirmation",
                activity_type=EmailActivity.ActivityType.SENT,
            )

        except Exception:
            logger.exception("Lead confirmation email failed for lead %s", lead.pk)
            EmailLog.objects.create(
                lead=lead,
                recipient=lead.email,
                status=EmailLog.Status.FAILED,
            )

        try:
            create_nurture_sequence_for_lead(lead)

            create_activity(
                lead=lead,
                activity_type=CRMActivity.ActivityType.EMAIL_SENT,
                title="Nurture Sequence Started",
                description="Automated nurture sequence created.",
            )

        except Exception:
            logger.exception("Nurture sequence creation failed for lead %s", lead.pk)

        return Response(
            {
                "success": True,
                "created": created,
                "message": (
                    "Lead created successfully."
                    if created
                    else "Existing lead updated successfully."
                ),
                "lead": LeadSerializer(lead).data,
            },
            status=(
                status.HTTP_201_CREATED
                if created
                else status.HTTP_200_OK
            ),
        )


@api_view(["PUT"])
@authentication_classes([CsrfExemptSessionAuthentication])
@permission_classes([IsAuthenticated])
def update_lead_status(request, lead_id):
    try:
        lead = Lead.objects.get(id=lead_id)
    except Lead.DoesNotExist:
        return Response(
            {
                "success": False,
                "message": "Lead not found",
            },
            status=status.HTTP_404_NOT_FOUND,
        )

    new_status = request.data.get("status")
    allowed_statuses = [
        choice[0]
        for choice in Lead.Status.choices
    ]

    if new_status not in allowed_statuses:
        return Response(
            {
                "success": False,
                "message": "Invalid lead status.",
                "allowed_statuses": allowed_statuses,
            },
            status=status.HTTP_400_BAD_REQUEST,
        )

    lead = change_lead_status(
        lead=lead,
        new_status=new_status,
        changed_by=request.user,
    )

    return Response(
        {
            "success": True,
            "message": "Lead status updated successfully.",
            "lead": LeadSerializer(lead).data,
        }
    )

@api_view(["GET"])
@authentication_classes([SessionAuthentication])
@permission_classes([IsAuthenticated])
def lead_status_history(request, lead_id):
    try:
        lead = Lead.objects.get(id=lead_id)
    except Lead.DoesNotExist:
        return Response(
            {
                "success": False,
                "message": "Lead not found",
            },
            status=status.HTTP_404_NOT_FOUND,
        )

    history = LeadStatusHistory.objects.filter(lead=lead)
    serializer = LeadStatusHistorySerializer(
        history,
        many=True,
    )

    return Response(
        {
            "success": True,
            "history": serializer.data,
        }
    )


@api_view(["GET"])
@authentication_classes([SessionAuthentication])
@permission_classes([IsAuthenticated])
def lead_activity_timeline(request, lead_id):
    try:
        lead = Lead.objects.get(id=lead_id)
    except Lead.DoesNotExist:
        return Response(
            {
                "success": False,
                "message": "Lead not found",
            },
            status=status.HTTP_404_NOT_FOUND,
        )

    activities = CRMActivity.objects.filter(
        lead=lead
    ).order_by("-created_at")

    serializer = CRMActivitySerializer(
        activities,
        many=True,
    )

    return Response(
        {
            "success": True,
            "activities": serializer.data,
        }
    )


# ==========================================================
# Discovery Calls
# ==========================================================

class DiscoveryCallListCreateView(generics.ListCreateAPIView):
    queryset = DiscoveryCall.objects.select_related(
        "lead",
        "opportunity",
    ).all()

    serializer_class = DiscoveryCallSerializer
    authentication_classes = [SessionAuthentication]

    def get_permissions(self):
        """Allow public booking submissions but protect CRM listing."""
        if self.request.method == "POST":
            permission_classes = [AllowAny]
        else:
            permission_classes = [IsAuthenticated]

        return [permission() for permission in permission_classes]

    @transaction.atomic
    def perform_create(self, serializer):
        validated_data = serializer.validated_data

        supplied_lead = validated_data.get("lead")

        if supplied_lead and not self.request.user.is_authenticated:
            raise PermissionDenied(
                "Authentication is required to book against an existing CRM lead."
            )

        name = validated_data.pop("name", "")
        email = validated_data.pop("email", "")
        company = validated_data.pop("company", "")
        validated_data.pop("phone", None)

        if supplied_lead:
            lead = supplied_lead
            lead_created = False
        else:
            lead_data = {
                "name": name,
                "email": email,
                "company": company,
                "service": Lead.Service.CONSULTANCY,
                "system_type": Lead.SystemType.NOT_SURE,
                "company_size": "",
                "system_maturity": "",
                "timeline": Lead.Timeline.NOT_SURE,
                "budget": Lead.Budget.NOT_SURE,
                "challenge": (
                    validated_data.get("notes")
                    or "Discovery call booked through the website."
                ),
            }

            lead, lead_created = find_or_create_lead_from_submission(
                lead_data
            )

        booking = serializer.save(lead=lead)

        if lead.status != Lead.Status.DISCOVERY_SCHEDULED:
            old_status = lead.status

            lead.status = Lead.Status.DISCOVERY_SCHEDULED
            lead.save(
                update_fields=["status", "updated_at"]
            )

            LeadStatusHistory.objects.create(
                lead=lead,
                old_status=old_status,
                new_status=Lead.Status.DISCOVERY_SCHEDULED,
                changed_by=(
                    self.request.user
                    if self.request.user.is_authenticated
                    else None
                ),
            )

            create_activity(
                lead=lead,
                activity_type=CRMActivity.ActivityType.STATUS_CHANGED,
                title="Lead Status Automatically Updated",
                description=(
                    "Lead status automatically changed from "
                    f"{old_status} to "
                    f"{Lead.Status.DISCOVERY_SCHEDULED} "
                    "because a discovery call was booked."
                ),
                performed_by=(
                    self.request.user
                    if self.request.user.is_authenticated
                    else None
                ),
            )

        create_activity(
            lead=lead,
            activity_type=CRMActivity.ActivityType.DISCOVERY_CALL,
            title="Discovery Call Booked",
            description=(
                f"Discovery call scheduled for {booking.scheduled_at}."
            ),
            performed_by=(
                self.request.user
                if self.request.user.is_authenticated
                else None
            ),
        )

        if lead_created:
            create_activity(
                lead=lead,
                activity_type=CRMActivity.ActivityType.LEAD_CREATED,
                title="Lead Created from Discovery Booking",
                description=(
                    "A new CRM lead was created automatically "
                    "from the public discovery booking form."
                ),
            )

        # Send emails only after the booking transaction commits.
        transaction.on_commit(
            lambda: _send_discovery_call_notifications(booking)
        )


class AvailabilityView(APIView):
    def get(self, request):
        now = timezone.now()
        available_slots = []

        working_days = [0, 1, 2, 3, 4]
        working_hours = [9, 10, 11, 13, 14, 15, 16]
        booking_window_days = 31

        for day in range(booking_window_days):
            current_day = now + timedelta(days=day)

            if current_day.weekday() not in working_days:
                continue

            for hour in working_hours:
                slot = current_day.replace(
                    hour=hour,
                    minute=0,
                    second=0,
                    microsecond=0,
                )

                booked = DiscoveryCall.objects.filter(
                    scheduled_at=slot,
                    status=DiscoveryCall.Status.SCHEDULED,
                ).exists()

                if not booked and slot > now:
                    available_slots.append(slot)

        return Response(
            {
                "available_slots": available_slots,
                "working_days": "Monday to Friday",
                "working_hours": working_hours,
                "booking_window_days": booking_window_days,
                "timezone": "Europe/London",
            }
        )


@api_view(["GET"])
@authentication_classes([SessionAuthentication])
@permission_classes([IsAuthenticated])
def lead_discovery_calls(request, lead_id):
    try:
        lead = Lead.objects.get(id=lead_id)
    except Lead.DoesNotExist:
        return Response(
            {
                "success": False,
                "message": "Lead not found",
            },
            status=status.HTTP_404_NOT_FOUND,
        )

    bookings = DiscoveryCall.objects.filter(
        lead=lead
    ).select_related(
        "lead",
        "opportunity",
    ).order_by("-scheduled_at")

    serializer = DiscoveryCallSerializer(
        bookings,
        many=True,
    )

    return Response(
        {
            "success": True,
            "lead_id": lead.id,
            "bookings": serializer.data,
        }
    )


@api_view(["PATCH"])
@authentication_classes([CsrfExemptSessionAuthentication])
@permission_classes([IsAuthenticated])
def update_discovery_call_status(request, booking_id):
    try:
        booking = DiscoveryCall.objects.get(id=booking_id)
    except DiscoveryCall.DoesNotExist:
        return Response(
            {
                "success": False,
                "message": "Discovery call booking not found",
            },
            status=status.HTTP_404_NOT_FOUND,
        )

    new_status = request.data.get("status")

    valid_statuses = [
        DiscoveryCall.Status.SCHEDULED,
        DiscoveryCall.Status.COMPLETED,
        DiscoveryCall.Status.CANCELLED,
        DiscoveryCall.Status.NO_SHOW,
    ]

    if new_status not in valid_statuses:
        return Response(
            {
                "success": False,
                "message": "Invalid booking status",
                "valid_statuses": valid_statuses,
            },
            status=status.HTTP_400_BAD_REQUEST,
        )

    booking.status = new_status
    booking.save(update_fields=["status", "updated_at"])

    serializer = DiscoveryCallSerializer(booking)

    return Response(
        {
            "success": True,
            "message": "Discovery call status updated successfully",
            "booking": serializer.data,
        }
    )


@api_view(["PATCH"])
@authentication_classes([CsrfExemptSessionAuthentication])
@permission_classes([IsAuthenticated])
def update_discovery_call_management(
    request,
    booking_id,
):
    try:
        booking = DiscoveryCall.objects.get(id=booking_id)
    except DiscoveryCall.DoesNotExist:
        return Response(
            {
                "success": False,
                "message": "Discovery call booking not found",
            },
            status=status.HTTP_404_NOT_FOUND,
        )

    previous_values = {
        "status": booking.status,
        "call_outcome": booking.call_outcome,
        "summary": booking.summary,
        "follow_up_required": booking.follow_up_required,
        "follow_up_date": booking.follow_up_date,
        "next_stage": booking.next_stage,
    }

    serializer = DiscoveryCallSerializer(
        booking,
        data=request.data,
        partial=True,
    )

    if not serializer.is_valid():
        return Response(
            {
                "success": False,
                "errors": serializer.errors,
            },
            status=status.HTTP_400_BAD_REQUEST,
        )

    updated_booking = serializer.save()

    performed_by = request.user

    log_discovery_call_update(
        discovery_call=updated_booking,
        previous_values=previous_values,
        performed_by=performed_by,
    )

    update_lead_status_from_discovery_call(
        discovery_call=updated_booking,
        performed_by=performed_by,
    )

    return Response(
        {
            "success": True,
            "message": (
                "Discovery call management details "
                "updated successfully"
            ),
            "booking": DiscoveryCallSerializer(
                updated_booking
            ).data,
        }
    )


# ==========================================================
# Opportunities
# ==========================================================

@api_view(["POST"])
@authentication_classes([CsrfExemptSessionAuthentication])
@permission_classes([IsAuthenticated])
@transaction.atomic
def convert_discovery_call_to_opportunity(request, booking_id):
    try:
        booking = DiscoveryCall.objects.select_related(
            "lead",
            "opportunity",
        ).get(id=booking_id)
    except DiscoveryCall.DoesNotExist:
        return Response(
            {
                "success": False,
                "message": "Discovery call booking not found.",
            },
            status=status.HTTP_404_NOT_FOUND,
        )

    if booking.status != DiscoveryCall.Status.COMPLETED:
        return Response(
            {
                "success": False,
                "message": (
                    "Only completed discovery calls can be converted "
                    "to opportunities."
                ),
            },
            status=status.HTTP_400_BAD_REQUEST,
        )

    if booking.converted_to_opportunity or booking.opportunity_id:
        return Response(
            {
                "success": False,
                "message": (
                    "This discovery call has already been converted "
                    "to an opportunity."
                ),
                "opportunity": (
                    OpportunitySerializer(booking.opportunity).data
                    if booking.opportunity
                    else None
                ),
            },
            status=status.HTTP_400_BAD_REQUEST,
        )

    opportunity_data = {
        "lead": booking.lead_id,
        "name": request.data.get("name"),
        "estimated_value": request.data.get("estimated_value"),
        "probability": request.data.get("probability", 50),
        "expected_close_date": request.data.get(
            "expected_close_date",
        ),
        "description": (
            request.data.get("description")
            or booking.summary
            or booking.follow_up_notes
            or "Opportunity created from a completed discovery call."
        ),
    }

    serializer = OpportunitySerializer(data=opportunity_data)

    if not serializer.is_valid():
        return Response(
            {
                "success": False,
                "message": "Please correct the opportunity details.",
                "errors": serializer.errors,
            },
            status=status.HTTP_400_BAD_REQUEST,
        )

    opportunity = serializer.save()

    booking.converted_to_opportunity = True
    booking.opportunity = opportunity
    booking.save(
        update_fields=[
            "converted_to_opportunity",
            "opportunity",
            "updated_at",
        ],
    )

    log_opportunity_created(
        opportunity=opportunity,
        performed_by=request.user,
    )

    return Response(
        {
            "success": True,
            "message": "Discovery call converted successfully.",
            "booking": DiscoveryCallSerializer(booking).data,
            "opportunity": OpportunitySerializer(opportunity).data,
        },
        status=status.HTTP_201_CREATED,
    )


class OpportunityListCreateView(
    generics.ListCreateAPIView
):
    queryset = Opportunity.objects.select_related(
        "lead"
    ).all()

    serializer_class = OpportunitySerializer
    authentication_classes = [
        CsrfExemptSessionAuthentication
    ]
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        queryset = super().get_queryset()

        lead_id = self.request.query_params.get("lead")
        stage = self.request.query_params.get("stage")

        if lead_id:
            queryset = queryset.filter(lead_id=lead_id)

        if stage:
            queryset = queryset.filter(stage=stage)

        return queryset

    def perform_create(self, serializer):
        opportunity = serializer.save()

        log_opportunity_created(
            opportunity=opportunity,
            performed_by=(
                self.request.user
                if self.request.user.is_authenticated
                else None
            ),
        )


class OpportunityDetailView(
    generics.RetrieveUpdateDestroyAPIView
):
    queryset = Opportunity.objects.select_related(
        "lead"
    ).all()

    serializer_class = OpportunitySerializer
    authentication_classes = [
        CsrfExemptSessionAuthentication
    ]
    permission_classes = [IsAuthenticated]

    @transaction.atomic
    def perform_update(self, serializer):
        opportunity = self.get_object()

        previous_values = {
            "name": opportunity.name,
            "stage": opportunity.stage,
            "estimated_value": opportunity.estimated_value,
            "probability": opportunity.probability,
            "expected_close_date": (
                opportunity.expected_close_date
            ),
            "description": opportunity.description,
        }

        updated_opportunity = serializer.save()

        performed_by = (
            self.request.user
            if self.request.user.is_authenticated
            else None
        )

        stage_changed = (
            previous_values["stage"]
            != updated_opportunity.stage
        )

        if stage_changed:
            target_lead_status = (
                OPPORTUNITY_STAGE_TO_LEAD_STATUS.get(
                    updated_opportunity.stage
                )
            )

            if (
                target_lead_status
                and updated_opportunity.lead.status
                != target_lead_status
            ):
                change_lead_status(
                    lead=updated_opportunity.lead,
                    new_status=target_lead_status,
                    changed_by=performed_by,
                )

        log_opportunity_updated(
            opportunity=updated_opportunity,
            previous_values=previous_values,
            performed_by=performed_by,
        )

    def perform_destroy(self, instance):
        lead = instance.lead
        opportunity_name = instance.name
        stage_value = instance.stage
        estimated_value = instance.estimated_value

        instance.delete()

        log_opportunity_deleted(
            lead=lead,
            opportunity_name=opportunity_name,
            stage=stage_value,
            estimated_value=estimated_value,
            performed_by=(
                self.request.user
                if self.request.user.is_authenticated
                else None
            ),
        )


@api_view(["GET"])
@authentication_classes([SessionAuthentication])
@permission_classes([IsAuthenticated])
def opportunity_forecast(request):
    opportunities = Opportunity.objects.all()

    open_opportunities = opportunities.exclude(
        stage__in=[
            Opportunity.Stage.WON,
            Opportunity.Stage.LOST,
        ]
    )

    won_opportunities = opportunities.filter(
        stage=Opportunity.Stage.WON,
    )

    lost_opportunities = opportunities.filter(
        stage=Opportunity.Stage.LOST,
    )

    pipeline_value = sum(
        (
            opportunity.estimated_value
            for opportunity in open_opportunities
        ),
        Decimal("0.00"),
    )

    forecast_value = sum(
        (
            opportunity.forecast_value
            for opportunity in open_opportunities
        ),
        Decimal("0.00"),
    )

    won_revenue = sum(
        (
            opportunity.estimated_value
            for opportunity in won_opportunities
        ),
        Decimal("0.00"),
    )

    return Response(
        {
            "total_opportunities": opportunities.count(),
            "open_opportunities": open_opportunities.count(),
            "won_opportunities": won_opportunities.count(),
            "lost_opportunities": lost_opportunities.count(),
            "pipeline_value": f"{pipeline_value:.2f}",
            "forecast_value": f"{forecast_value:.2f}",
            "won_revenue": f"{won_revenue:.2f}",
        }
    )
