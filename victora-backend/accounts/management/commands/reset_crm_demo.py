from django.core.management.base import BaseCommand

from leads.models import (
    Lead,
    LeadNote,
    LeadStatusHistory,
    EmailActivity,
    EmailLog,
)


class Command(BaseCommand):
    help = "Reset CRM demo data"

    def handle(self, *args, **kwargs):
        self.stdout.write(self.style.WARNING("Resetting CRM demo data..."))

        LeadNote.objects.all().delete()
        self.stdout.write(self.style.SUCCESS("✓ Lead notes cleared"))

        LeadStatusHistory.objects.all().delete()
        self.stdout.write(self.style.SUCCESS("✓ Status history cleared"))

        EmailActivity.objects.all().delete()
        self.stdout.write(self.style.SUCCESS("✓ Email activity cleared"))

        EmailLog.objects.all().delete()
        self.stdout.write(self.style.SUCCESS("✓ Email logs cleared"))

        Lead.objects.update(status="new")
        self.stdout.write(self.style.SUCCESS("✓ All lead statuses reset"))

        self.stdout.write(
            self.style.SUCCESS(
                "\nCRM demo environment has been reset successfully."
            )
        )