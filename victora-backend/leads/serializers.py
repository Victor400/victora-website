from rest_framework import serializers
from .models import Lead, LeadNote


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