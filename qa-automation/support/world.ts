import {
  chromium,
  request,
  type Browser,
  type BrowserContext,
  type Page,
  type APIRequestContext,
} from 'playwright';

import {
  setWorldConstructor,
  World,
  type IWorldOptions,
} from '@cucumber/cucumber';

import { createApiClient, API_BASE_URL } from '../api/apiClient';
import { authenticateApiRequest } from '../helpers/api/apiAuthentication';
import type { CrmCredentials } from '../helpers/api/apiAuthentication';
import type { TechnologyReviewPage } from '../pages/TechnologyReviewPage';
import type { TechnologyReviewFormData } from '../pages/TechnologyReviewPage';

const API_ROOT_URL = API_BASE_URL.replace(/\/api\/?$/, '');

function requireCrmCredentials(): CrmCredentials {
  const username = process.env.CRM_USERNAME;
  const password = process.env.CRM_PASSWORD;

  if (!username || !password) {
    throw new Error(
      'CRM_USERNAME and CRM_PASSWORD environment variables are required to run Cucumber tests.',
    );
  }

  return { username, password };
}

export class TechnologyReviewWorld extends World {
  browser?: Browser;
  context?: BrowserContext;
  page?: Page;
  apiRequest?: APIRequestContext;

  api?: ReturnType<typeof createApiClient>;
  technologyReviewPage?: TechnologyReviewPage;

  formData?: TechnologyReviewFormData;
  createdLeadId?: number;
  creationResponseBody?: Record<string, any>;
  leadDetailBody?: Record<string, any>;

  constructor(options: IWorldOptions) {
    super(options);
  }

  get baseUrl(): string {
    return process.env.BASE_URL || 'http://127.0.0.1:5173';
  }

  async startBrowser(): Promise<void> {
    this.browser = await chromium.launch({
      headless: process.env.CUCUMBER_HEADLESS !== 'false',
    });

    this.context = await this.browser.newContext({
      baseURL: this.baseUrl,
    });

    this.page = await this.context.newPage();

    this.apiRequest = await request.newContext({
      baseURL: API_ROOT_URL,
      extraHTTPHeaders: {
        Accept: 'application/json',
      },
    });

    this.api = createApiClient(this.apiRequest);
  }

  async authenticateCrmApi(): Promise<void> {
    if (!this.apiRequest) {
      throw new Error('API request context has not been initialised.');
    }

    await authenticateApiRequest(this.apiRequest, requireCrmCredentials());
  }

  async closeBrowser(): Promise<void> {
    await this.apiRequest?.dispose();
    await this.context?.close();
    await this.browser?.close();
  }
}

setWorldConstructor(TechnologyReviewWorld);
