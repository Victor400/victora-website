from rest_framework import serializers

from .models import (
    CRMActivity,
    DiscoveryCall,
    Lead,
    LeadNote,
    LeadStatusHistory,
    Opportunity,
)


OPPORTUNITY_STAGE_PROBABILITIES = {
    Opportunity.Stage.PROSPECT: 10,
    Opportunity.Stage.QUALIFIED: 30,
    Opportunity.Stage.PROPOSAL: 60,
    Opportunity.Stage.NEGOTIATION: 80,
    Opportunity.Stage.WON: 100,
    Opportunity.Stage.LOST: 0,
}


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
    lead_name = serializers.CharField(
        source="lead.name",
        read_only=True,
    )

    lead_email = serializers.EmailField(
        source="lead.email",
        read_only=True,
    )

    formatted_scheduled_at = serializers.SerializerMethodField()

    name = serializers.CharField(
        write_only=True,
        required=False,
        allow_blank=True,
    )

    email = serializers.EmailField(
        write_only=True,
        required=False,
    )

    company = serializers.CharField(
        write_only=True,
        required=False,
        allow_blank=True,
    )

    phone = serializers.CharField(
        write_only=True,
        required=False,
        allow_blank=True,
    )

    class Meta:
        model = DiscoveryCall
        fields = [
            "id",
            "lead",
            "lead_name",
            "lead_email",
            "name",
            "email",
            "company",
            "phone",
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
            "converted_to_opportunity",
            "opportunity",
            "meeting_link",
            "timezone",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "lead_name",
            "lead_email",
            "formatted_scheduled_at",
            "call_outcome",
            "summary",
            "follow_up_required",
            "follow_up_date",
            "follow_up_notes",
            "next_stage",
            "converted_to_opportunity",
            "opportunity",
            "created_at",
            "updated_at",
        ]

        extra_kwargs = {
            "lead": {
                "required": False,
                "allow_null": True,
            },
        }

    def get_formatted_scheduled_at(self, obj):
        return obj.scheduled_at.strftime("%d %B %Y at %H:%M")

    def validate(self, attrs):
        lead = attrs.get("lead")
        email = attrs.get("email")

        if not lead and not email:
            raise serializers.ValidationError(
                {
                    "email": (
                        "Email is required when a lead ID is not supplied."
                    )
                }
            )

        return attrs


class OpportunitySerializer(serializers.ModelSerializer):
    lead_name = serializers.CharField(
        source="lead.name",
        read_only=True,
    )

    lead_email = serializers.EmailField(
        source="lead.email",
        read_only=True,
    )

    stage_display = serializers.CharField(
        source="get_stage_display",
        read_only=True,
    )

    forecast_value = serializers.DecimalField(
        max_digits=12,
        decimal_places=2,
        read_only=True,
    )

    class Meta:
        model = Opportunity
        fields = [
            "id",
            "lead",
            "lead_name",
            "lead_email",
            "name",
            "stage",
            "stage_display",
            "estimated_value",
            "probability",
            "forecast_value",
            "expected_close_date",
            "description",
            "created_at",
            "updated_at",
        ]
        read_only_fields = [
            "id",
            "lead_name",
            "lead_email",
            "stage_display",
            "forecast_value",
            "created_at",
            "updated_at",
        ]

    def validate_probability(self, value):
        if value < 0 or value > 100:
            raise serializers.ValidationError(
                "Probability must be between 0 and 100.",
            )

        return value

    def validate(self, attrs):
        attrs = super().validate(attrs)

        requested_stage = attrs.get("stage")
        current_stage = (
            self.instance.stage
            if self.instance
            else None
        )

        stage_changed = (
            requested_stage is not None
            and requested_stage != current_stage
        )

        if stage_changed:
            attrs["probability"] = (
                OPPORTUNITY_STAGE_PROBABILITIES[requested_stage]
            )
        elif self.instance is None and "probability" not in attrs:
            initial_stage = (
                requested_stage or Opportunity.Stage.PROSPECT
            )
            attrs["probability"] = (
                OPPORTUNITY_STAGE_PROBABILITIES[initial_stage]
            )

        return attrs