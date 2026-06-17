import {
  test as baseTest,
  expect,
  Page,
  BrowserContext
} from '@playwright/test';

import envConfig from '../config/env';
import { login } from '../utils/auth';

import { HomePage } from '../pages/homePage';
import { ManageProfilesPage } from '../pages/manageProfilesPage';
import { ManufacturerPage } from '../pages/manufacturerPage';
import { RetailerPage } from '../pages/retailerPage';
import { CircanaPage } from '../pages/circanaPage';
import { GeographyMainPage } from '../pages/geographyMainPage';
import { GeographyCreationPage } from '../pages/geographyCreationPage';
import { GeographyMappingPage } from '../pages/geographyMappingPage';
import { ReleaseEvaluationPage } from '../pages/releaseEvaluationPage';
import { GeographyNamingPage } from '../pages/geographyNamingPage';
import { FinalReviewPage } from '../pages/finalReviewPage';
import { LoginPage } from '../pages/loginPage';

type AppFixtures = {
  appContext: BrowserContext;
  authenticatedPage: Page;

  homePage: HomePage;
  manageProfilesPage: ManageProfilesPage;
  manufacturerPage: ManufacturerPage;
  retailerPage: RetailerPage;
  circanaPage: CircanaPage;

  geographyMainPage: GeographyMainPage;
  geographyCreationPage: GeographyCreationPage;
  geographyMappingPage: GeographyMappingPage;
  releaseEvaluationPage: ReleaseEvaluationPage;
  geographyNamingPage: GeographyNamingPage;
  finalReviewPage: FinalReviewPage;

  loginPage: LoginPage;
};

export const test = baseTest.extend<AppFixtures>({

  /**
   * Worker-scoped authenticated browser context
   */
  appContext: [
    async ({ browser }, use) => {

      console.log('========== WORKER START ==========');

      const context = await browser.newContext();

      const page = await context.newPage();

      if (envConfig.authRequired) {
        console.log('Logging in...');
        await login(page);
      }

      console.log('Login complete, current URL:', page.url());

      //console.log('Opening application...');

      //await page.waitForLoadState('networkidle');

      // const loader = page.locator('#loading');
      // try {
      //   await loader.waitFor({ state: 'hidden', timeout: 60000 });
      // } catch{
      //   console.log('Loader not found or already hidden');
      // }

      // const menuButton = page.locator('#menu #menu-left');
      
      // await expect(menuButton).toBeVisible({ timeout: 30000 });

      // await menuButton.click();

      // await page.getByRole('link').nth(1).click();

      // await page.getByText(
      //   'Geography Builder',
      //   { exact: true }
      // ).click();

      // await page.waitForFunction(
      //   () =>
      //     location.href.includes('/native') ||
      //     location.href.includes('#/native'),
      //   undefined,
      //   { timeout: 30000 }
      // );

      // console.log(
      //   'Authenticated URL:',
      //   page.url()
      // );

      await use(context);

      await context.close();

      console.log('========== WORKER END ==========');

    },
    { scope: 'worker' }
  ],

  /**
   * Reuse SAME authenticated page
   */
  authenticatedPage: async ({ appContext }, use) => {

    const pages = appContext.pages();

    const page = pages[0];

    console.log(
      'authenticatedPage URL:',
      page.url()
    );

    await use(page);

  },

  homePage: async ({ authenticatedPage }, use) => {

    console.log(
      'HomePage fixture URL:',
      authenticatedPage.url()
    );

    await use(
      new HomePage(authenticatedPage)
    );
  },

  manageProfilesPage: async ({ authenticatedPage }, use) => {
    await use(
      new ManageProfilesPage(authenticatedPage)
    );
  },

  manufacturerPage: async ({ authenticatedPage }, use) => {
    await use(
      new ManufacturerPage(authenticatedPage)
    );
  },

  retailerPage: async ({ authenticatedPage }, use) => {
    await use(
      new RetailerPage(authenticatedPage)
    );
  },

  circanaPage: async ({ authenticatedPage }, use) => {
    await use(
      new CircanaPage(authenticatedPage)
    );
  },

  loginPage: async ({ authenticatedPage }, use) => {
    await use(
      new LoginPage(authenticatedPage)
    );
  },

  geographyMainPage: async ({ authenticatedPage }, use) => {
    await use(
      new GeographyMainPage(authenticatedPage)
    );
  },

  geographyCreationPage: async ({ authenticatedPage }, use) => {
    await use(
      new GeographyCreationPage(authenticatedPage)
    );
  },

  geographyMappingPage: async ({ authenticatedPage }, use) => {
    await use(
      new GeographyMappingPage(authenticatedPage)
    );
  },

  releaseEvaluationPage: async ({ authenticatedPage }, use) => {
    await use(
      new ReleaseEvaluationPage(authenticatedPage)
    );
  },

  geographyNamingPage: async ({ authenticatedPage }, use) => {
    await use(
      new GeographyNamingPage(authenticatedPage)
    );
  },

  finalReviewPage: async ({ authenticatedPage }, use) => {
    await use(
      new FinalReviewPage(authenticatedPage)
    );
  }

});

export { expect };