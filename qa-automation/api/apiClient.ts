import { APIRequestContext } from '@playwright/test';
import type { DiscoveryCallStatus } from './types';

export const API_BASE_URL =
  process.env.API_BASE_URL || 'http://127.0.0.1:8000/api';

export function createApiClient(request: APIRequestContext) {
  return {
    async createLead(payload: Record<string, unknown>) {
      return request.post(`${API_BASE_URL}/leads/`, {
        data: payload,
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
      });
    },

    async getLeadDetail(leadId: number | string) {
      return request.get(`${API_BASE_URL}/crm/leads/${leadId}/`, {
        headers: {
          Accept: 'application/json',
        },
      });
    },

    async getLeadList(params: Record<string, string> = {}) {
      return request.get(`${API_BASE_URL}/crm/leads/`, {
        params,
        headers: {
          Accept: 'application/json',
        },
      });
    },

    async getOpportunityForecast() {
      return request.get(`${API_BASE_URL}/opportunities/forecast/`, {
        headers: {
          Accept: 'application/json',
        },
      });
    },

    async getDiscoveryCalls() {
      return request.get(`${API_BASE_URL}/discovery-calls/`, {
        headers: {
          Accept: 'application/json',
        },
      });
    },

    async getDiscoveryCallAvailability() {
      return request.get(`${API_BASE_URL}/discovery-calls/availability/`, {
        headers: {
          Accept: 'application/json',
        },
      });
    },

    async createDiscoveryCall(payload: Record<string, unknown>) {
      return request.post(`${API_BASE_URL}/discovery-calls/`, {
        data: payload,
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
      });
    },

    async updateDiscoveryCallStatus(
      bookingId: number | string,
      status: DiscoveryCallStatus,
    ) {
      return request.patch(
        `${API_BASE_URL}/discovery-calls/${bookingId}/status/`,
        {
          data: { status },
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
        },
      );
    },

    async updateDiscoveryCallManagement(
      bookingId: number | string,
      payload: Record<string, unknown>,
    ) {
      return request.patch(
        `${API_BASE_URL}/discovery-calls/${bookingId}/management/`,
        {
          data: payload,
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
        },
      );
    },
  };
}
