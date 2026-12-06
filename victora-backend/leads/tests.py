from unittest.mock import patch

from django.contrib.auth import get_user_model
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase

from .models import EmailActivity, EmailLog, Lead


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



class DiscoveryCallEmailAutomationTests(APITestCase):
    def setUp(self):
        self.url = reverse("discovery-call-list-create")

        self.booking_payload = {
            "name": "John Discovery",
            "email": "john@example.com",
            "company": "Example Technologies",
            "scheduled_at": "2030-06-15T10:00:00Z",
            "duration_minutes": 30,
            "meeting_type": "google_meet",
            "notes": "Discuss CRM automation requirements.",
        }

    def submit_booking(self):
        with self.captureOnCommitCallbacks(execute=True) as callbacks:
            response = self.client.post(
                self.url,
                self.booking_payload,
                format="json",
            )

        return response, callbacks

    @patch("leads.views.send_internal_discovery_call_notification")
    @patch("leads.views.send_discovery_call_confirmation_email")
    def test_booking_sends_both_notification_emails(
        self,
        mock_customer_email,
        mock_internal_email,
    ):
        response, callbacks = self.submit_booking()

        self.assertEqual(
            response.status_code,
            status.HTTP_201_CREATED,
        )
        self.assertEqual(len(callbacks), 1)

        mock_customer_email.assert_called_once()
        mock_internal_email.assert_called_once()

        self.assertEqual(EmailLog.objects.count(), 2)

        customer_log = EmailLog.objects.get(
            email_type="discovery_call_confirmation",
        )
        internal_log = EmailLog.objects.get(
            email_type="internal_discovery_call_notification",
        )

        self.assertEqual(
            customer_log.recipient,
            "john@example.com",
        )
        self.assertEqual(
            customer_log.status,
            EmailLog.Status.SENT,
        )

        self.assertEqual(
            internal_log.recipient,
            "contact@victora-tech.co.uk",
        )
        self.assertEqual(
            internal_log.status,
            EmailLog.Status.SENT,
        )

        self.assertTrue(
            EmailActivity.objects.filter(
                email_type="discovery_call_confirmation",
                activity_type=EmailActivity.ActivityType.SENT,
            ).exists()
        )

    @patch("leads.views.send_internal_discovery_call_notification")
    @patch(
        "leads.views.send_discovery_call_confirmation_email",
        side_effect=RuntimeError("Customer email service unavailable"),
    )
    def test_internal_notification_is_sent_if_customer_email_fails(
        self,
        mock_customer_email,
        mock_internal_email,
    ):
        response, callbacks = self.submit_booking()

        self.assertEqual(
            response.status_code,
            status.HTTP_201_CREATED,
        )
        self.assertEqual(len(callbacks), 1)

        mock_customer_email.assert_called_once()
        mock_internal_email.assert_called_once()

        customer_log = EmailLog.objects.get(
            email_type="discovery_call_confirmation",
        )
        internal_log = EmailLog.objects.get(
            email_type="internal_discovery_call_notification",
        )

        self.assertEqual(
            customer_log.status,
            EmailLog.Status.FAILED,
        )
        self.assertEqual(
            internal_log.status,
            EmailLog.Status.SENT,
        )

        self.assertFalse(
            EmailActivity.objects.filter(
                email_type="discovery_call_confirmation",
                activity_type=EmailActivity.ActivityType.SENT,
            ).exists()
        )


class CRMReadEndpointSecurityTests(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username="crm_security_admin",
            password="TestPassword123!",
        )

        self.existing_lead = Lead.objects.create(
            name="Security Test Lead",
            email="security@example.com",
            company="Security Test Ltd",
            service="qa",
            timeline="not_sure",
            budget="under_5k",
            challenge="Testing CRM endpoint access.",
        )

        self.endpoint_urls = [
            reverse("crm-dashboard"),
            reverse("lead-list"),
            reverse(
                "lead-detail",
                kwargs={"lead_id": self.existing_lead.id},
            ),
            reverse(
                "lead-status-history",
                kwargs={"lead_id": self.existing_lead.id},
            ),
            reverse(
                "lead-activity-timeline",
                kwargs={"lead_id": self.existing_lead.id},
            ),
            reverse(
                "lead-discovery-calls",
                kwargs={"lead_id": self.existing_lead.id},
            ),
            reverse("opportunity-forecast"),
        ]

    def test_anonymous_users_cannot_access_crm_read_endpoints(self):
        for url in self.endpoint_urls:
            with self.subTest(url=url):
                self.client.force_authenticate(user=None)

                response = self.client.get(url)

                self.assertEqual(
                    response.status_code,
                    status.HTTP_403_FORBIDDEN,
                    msg=f"Anonymous access was not blocked for {url}",
                )

    def test_authenticated_users_can_access_crm_read_endpoints(self):
        self.client.force_authenticate(user=self.user)

        for url in self.endpoint_urls:
            with self.subTest(url=url):
                response = self.client.get(url)

                self.assertEqual(
                    response.status_code,
                    status.HTTP_200_OK,
                    msg=f"Authenticated access failed for {url}",
                )
