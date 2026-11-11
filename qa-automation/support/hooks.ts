import { Before, After, Status } from '@cucumber/cucumber';
import { TechnologyReviewWorld } from './world';

Before(async function (this: TechnologyReviewWorld) {
  await this.startBrowser();
});

After(async function (this: TechnologyReviewWorld, scenario) {
  if (scenario.result?.status === Status.FAILED && this.page) {
    const screenshot = await this.page.screenshot({
      fullPage: true,
    });

    await this.attach(screenshot, 'image/png');
  }

  await this.closeBrowser();
});
