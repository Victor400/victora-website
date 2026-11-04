from django.contrib.auth import get_user_model
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase

from .models import Lead


User = get_user_model()


class LeadSearchAndFilteringTests(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username="lead_search_admin",
            password="TestPassword123!",
        )

        self.client.force_authenticate(user=self.user)

        self.url = reverse("lead-list")

        self.cold_lead = self.create_lead(
            name="Alice Johnson",
            email="alice@example.com",
            company="Alpha Technologies",
            timeline="not_sure",
            budget="under_5k",
            status_value="new",
        )

        self.warm_lead = self.create_lead(
            name="Robert Smith",
            email="robert@example.com",
            company="Beta Solutions",
            timeline="immediate",
            budget="5_10k",
            status_value="qualified",
        )

        self.hot_lead = self.create_lead(
            name="Sarah Williams",
            email="sarah@example.com",
            company="Gamma Systems",
            timeline="immediate",
            budget="25k_plus",
            system_maturity="growing",
            status_value="won",
        )

    def create_lead(
        self,
        name,
        email,
        company,
        timeline,
        budget,
        status_value="new",
        system_maturity="",
    ):
        return Lead.objects.create(
            name=name,
            email=email,
            company=company,
            service="qa",
            timeline=timeline,
            budget=budget,
            challenge="Test lead challenge",
            system_maturity=system_maturity,
            status=status_value,
        )

    def get_lead_ids(self, response):
        return {
            lead["id"]
            for lead in response.data["leads"]
        }

    def test_unauthenticated_user_cannot_access_leads(self):
        self.client.force_authenticate(user=None)

        response = self.client.get(self.url)

        self.assertEqual(
            response.status_code,
            status.HTTP_403_FORBIDDEN,
        )

    def test_search_by_name(self):
        response = self.client.get(
            self.url,
            {"search": "Alice"},
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["count"], 1)
        self.assertEqual(
            self.get_lead_ids(response),
            {self.cold_lead.id},
        )

    def test_search_by_email(self):
        response = self.client.get(
            self.url,
            {"search": "robert@example.com"},
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["count"], 1)
        self.assertEqual(
            self.get_lead_ids(response),
            {self.warm_lead.id},
        )

    def test_search_by_company(self):
        response = self.client.get(
            self.url,
            {"search": "Gamma Systems"},
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["count"], 1)
        self.assertEqual(
            self.get_lead_ids(response),
            {self.hot_lead.id},
        )

    def test_search_is_case_insensitive(self):
        response = self.client.get(
            self.url,
            {"search": "ALICE"},
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(
            self.get_lead_ids(response),
            {self.cold_lead.id},
        )

    def test_filter_by_status(self):
        response = self.client.get(
            self.url,
            {"status": "qualified"},
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["count"], 1)
        self.assertEqual(
            self.get_lead_ids(response),
            {self.warm_lead.id},
        )

    def test_filter_by_lead_category(self):
        response = self.client.get(
            self.url,
            {"lead_category": "qualified_opportunity"},
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["count"], 1)
        self.assertEqual(
            self.get_lead_ids(response),
            {self.hot_lead.id},
        )

    def test_filter_by_lead_temperature(self):
        response = self.client.get(
            self.url,
            {"lead_temperature": "warm"},
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["count"], 1)
        self.assertEqual(
            self.get_lead_ids(response),
            {self.warm_lead.id},
        )

    def test_combine_multiple_filters(self):
        response = self.client.get(
            self.url,
            {
                "status": "won",
                "lead_category": "qualified_opportunity",
                "lead_temperature": "hot",
            },
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["count"], 1)
        self.assertEqual(
            self.get_lead_ids(response),
            {self.hot_lead.id},
        )

    def test_search_and_status_filter_can_be_combined(self):
        response = self.client.get(
            self.url,
            {
                "search": "example.com",
                "status": "qualified",
            },
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["count"], 1)
        self.assertEqual(
            self.get_lead_ids(response),
            {self.warm_lead.id},
        )

    def test_empty_search_returns_all_leads(self):
        response = self.client.get(
            self.url,
            {"search": ""},
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["count"], 3)