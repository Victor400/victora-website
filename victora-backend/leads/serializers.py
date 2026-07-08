from rest_framework import serializers
from .models import Lead, LeadNote, LeadStatusHistory
from .models import CRMActivity
from rest_framework import serializers
from django.utils import timezone

from .models import DiscoveryCall

class LeadSerializer(serializers.ModelSerializer):
    class Meta:
        model = Lead
        fields = "__all__"
        read_only_fields = (
            "lead_score",
            "status",
            "created_at",
            "updated_at",
        )


class LeadNoteSerializer(serializers.ModelSerializer):

    class Meta:
        model = LeadNote

        fields = (
            "id",
            "lead",
            "note",
            "created_at",
            "updated_at",
        )

        read_only_fields = (
            "created_at",
            "updated_at",
        )

class LeadStatusHistorySerializer(serializers.ModelSerializer):
    changed_by_username = serializers.CharField(
        source="changed_by.username",
        read_only=True,
    )

    class Meta:
        model = LeadStatusHistory
        fields = (
            "id",
            "lead",
            "old_status",
            "new_status",
            "changed_by",
            "changed_by_username",
            "created_at",
        )
        read_only_fields = fields

class CRMActivitySerializer(serializers.ModelSerializer):
    performed_by_username = serializers.CharField(
        source="performed_by.username",
        read_only=True,
    )

    activity_type_display = serializers.CharField(
        source="get_activity_type_display",
        read_only=True,
    )

    class Meta:
        model = CRMActivity
        fields = (
            "id",
            "lead",
            "activity_type",
            "activity_type_display",
            "title",
            "description",
            "performed_by",
            "performed_by_username",
            "created_at",
        )
        read_only_fields = fields

class DiscoveryCallSerializer(serializers.ModelSerializer):
    lead_name = serializers.CharField(source="lead.name", read_only=True)
    lead_email = serializers.EmailField(source="lead.email", read_only=True)
    formatted_scheduled_at = serializers.SerializerMethodField()

    class Meta:
        model = DiscoveryCall
        fields = [
           "id",
           "lead",
           "lead_name",
           "lead_email",
           "scheduled_at",
           "formatted_scheduled_at",
           "duration_minutes",
           "meeting_type",
           "status",
           "notes",
           "call_outcome",
           "summary",
           "follow_up_required",
           "follow_up_date",
           "follow_up_notes",
           "next_stage",
           "meeting_link",
           "timezone",
           "created_at",
           "updated_at",
        ]

    def get_formatted_scheduled_at(self, obj):
        local_time = timezone.localtime(obj.scheduled_at)
        return local_time.strftime("%d %B %Y at %H:%M")

    def validate_scheduled_at(self, value):
        if value <= timezone.now():
            raise serializers.ValidationError(
                "Discovery calls cannot be booked in the past."
            )
        return value

    def validate(self, attrs):
        scheduled_at = attrs.get("scheduled_at")

        if scheduled_at:
            exists = DiscoveryCall.objects.filter(
                scheduled_at=scheduled_at,
                status=DiscoveryCall.Status.SCHEDULED,
            ).exists()

            if exists:
                raise serializers.ValidationError(
                    "This time slot has already been booked."
                )

        return attrs