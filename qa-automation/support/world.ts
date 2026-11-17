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

import { createApiClient } from '../api/apiClient';
import type { TechnologyReviewPage } from '../pages/TechnologyReviewPage';
import type { TechnologyReviewFormData } from '../pages/TechnologyReviewPage';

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

    this.apiRequest = await request.newContext();

    this.api = createApiClient(this.apiRequest);
  }

  async closeBrowser(): Promise<void> {
    await this.apiRequest?.dispose();
    await this.context?.close();
    await this.browser?.close();
  }
}

setWorldConstructor(TechnologyReviewWorld);
