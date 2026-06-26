from rest_framework import serializers
from .models import Lead, LeadNote, LeadStatusHistory
from .models import CRMActivity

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