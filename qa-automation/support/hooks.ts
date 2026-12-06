import { Before, After, Status } from '@cucumber/cucumber';
import { TechnologyReviewWorld } from './world';

// Set up the browser and API context for every scenario.
Before(async function (this: TechnologyReviewWorld) {
  await this.startBrowser();
});

// Authenticate only scenarios tagged @crm.
Before({ tags: '@crm' }, async function (this: TechnologyReviewWorld) {
  await this.authenticateCrmApi();
});

// Capture screenshots when scenarios fail and clean up resources.
After(async function (this: TechnologyReviewWorld, scenario) {
  if (scenario.result?.status === Status.FAILED && this.page) {
    const screenshot = await this.page.screenshot({
      fullPage: true,
    });

    await this.attach(screenshot, 'image/png');
  }

  await this.closeBrowser();
});
