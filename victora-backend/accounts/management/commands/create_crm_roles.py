from django.contrib.auth.models import Group
from django.core.management.base import BaseCommand


class Command(BaseCommand):
    help = "Create default CRM user roles."

    def handle(self, *args, **options):
        roles = [
            "Administrator",
            "Sales",
            "Consultant",
        ]

        for role in roles:
            group, created = Group.objects.get_or_create(name=role)

            if created:
                self.stdout.write(
                    self.style.SUCCESS(f"Created role: {group.name}")
                )
            else:
                self.stdout.write(
                    self.style.WARNING(f"Role already exists: {group.name}")
                )