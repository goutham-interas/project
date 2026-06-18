import path from 'node:path';
import { test, expect, BrowserContext, Page } from '@playwright/test';
import { testData, generateTestData } from '../utils/testData';
import { login } from '../utils/auth';
import { HomePage } from '../pages/homePage';
import { RetailerPage } from '../pages/retailerPage';
import { ManageProfilesPage } from '../pages/manageProfilesPage';
import envConfig from '../config/env';

test.describe('Retailer profile creation', () => {

  test.setTimeout(120000); // Set timeout to 2 minutes for this suite
  let context: BrowserContext;

  let sourcePage: Page;
  let page: Page;
  
  let homePage : HomePage;
  let retailerPage: RetailerPage;
  let manageProfilesPage: ManageProfilesPage;  

  test.beforeAll( async ({ browser }) => {

    console.log('=============== RETAILER SUITE STARTING ===============');
    context = await browser.newContext();

    sourcePage = await context.newPage();

    await login(sourcePage);

    if(envConfig.name === 'dev') {
      
      const loader = sourcePage.locator('#loader');
      try {
        await loader.waitFor({ state: 'hidden', timeout: 60000 });
      }catch{
        console.log('Loader did not disappear within 60 seconds, proceeding with tests');
      }

      const menuButton = sourcePage.locator('#menu #menu-left');
      await expect(menuButton).toBeVisible({ timeout: 30000 });

      await menuButton.click();

       await sourcePage.getByRole('link').nth(1).click();

      await sourcePage.getByText('Geography Builder', {exact: true}).click();

    }
  });

  test.afterAll( async () => {
    await context.close();
    console.log('=============== RETAILER SUITE COMPLETED ===============');
  });

  test.beforeEach(async () => {

    page = await context.newPage();
    
    await page.goto(sourcePage.url(), { waitUntil: 'domcontentloaded' });
    console.log('before Each - Current URL:', page.url());


    const loader = page.locator('#loader');
      try {
        await loader.waitFor({ state: 'hidden', timeout: 60000 });
      }catch{
        console.log('Loader did not disappear within 60 seconds, proceeding with tests');
      }

      const menuButton = page.locator('#menu #menu-left');
      await expect(menuButton).toBeVisible({ timeout: 30000 });

      await menuButton.click();

       await page.getByRole('link').nth(1).click();

      await page.locator('#menu-Geography-Builder').click();


      homePage = new HomePage(page);
      retailerPage = new RetailerPage(page);
      manageProfilesPage = new ManageProfilesPage(page);   
      console.log('Current URL:', page.url());
      
  });

  test('creates a retailer profile with valid data', async () => {

    const clientVisibleName = generateTestData.clientVisibleName('Retailer');
    // await homePage.goto();
    await homePage.openRetailer();
    await retailerPage.selectClientName(testData.clients.retailer.valid);
    await retailerPage.fillClientVisibleName(clientVisibleName);
    await retailerPage.selectOutlet(testData.outlets.retailer.liq);
    await retailerPage.chooseFreshlook(testData.profiles.retailer.freshlook.yes);
    await retailerPage.chooseClosedAndSold(testData.profiles.retailer.closedAndSold.include);
    await retailerPage.fillOwnerNumber(testData.profiles.retailer.ownerNumber);
    await retailerPage.fillBannerName(testData.profiles.retailer.bannerName);
    await retailerPage.fillNotes(testData.profiles.retailer.notes);

    // await retailerPage.saveProfile();
    // await expect(page).toHaveURL(/\/profile\/list$/);

    // //Search for the created profile
    // await manageProfilesPage.searchProfile(clientVisibleName);

    // const profileCount = await manageProfilesPage.getProfileCount();
    // await expect(manageProfilesPage.profileCards).toHaveCount(1);

    // //Delete the profile
    // await manageProfilesPage.deleteFirstProfile();
    // expect(await manageProfilesPage.isMessageVisible(testData.success.profileDeleted)).toBe(true);
    // await expect(page).toHaveURL(/\/profile\/list$/);
  });

  test('shows retailer validation messages when mandatory fields are missing', async () => {
    //await homePage.goto();
    await homePage.openRetailer();
    await retailerPage.saveProfile();
    // expect(await retailerPage.errorClientName()).toContain(testData.errors.client.selectionRequired);
    expect(await retailerPage.errorClientVisibleName()).toContain(testData.errors.client.visibleNameRequired);
    expect(await retailerPage.errorBannerField()).toContain(testData.errors.banner.required);
  });

  test('verifies default retailer selections', async () => {
    //await homePage.goto();
    await homePage.openRetailer();
    expect(await retailerPage.isFreshlookYesSelected()).toBe(false);
    expect(await retailerPage.isIncludeChecked()).toBe(false);
  });

  // test('retailer user can select Freshlook Participant using radio button', async ({ homePage, retailerPage }) => {
  //   await homePage.goto();
  //   await homePage.openRetailer();
  //   await retailerPage.chooseFreshlook(testData.profiles.retailer.freshlook.yes);
  //   expect(await retailerPage.isFreshlookYesSelected()).toBe(true);
  // });

  // test('retailer Owner Number accepts numeric values', async ({ homePage, retailerPage }) => {
  //   await homePage.goto();
  //   await homePage.openRetailer();
  //   await retailerPage.fillOwnerNumber(testData.profiles.retailer.ownerNumberTest);
  //   expect(await retailerPage.getOwnerNumberValue()).toBe(testData.profiles.retailer.ownerNumberTest);
  // });

  // test('retailer user can select Closed/Sold Store Decision options', async ({ homePage, retailerPage }) => {
  //   await homePage.goto();
  //   await homePage.openRetailer();
  //   await retailerPage.chooseClosedAndSold(testData.profiles.retailer.closedAndSold.include);
  //   expect(await retailerPage.isIncludeSelected()).toBe(true);
  // });

  // test('retailer list displays after selecting Client Name', async ({ homePage, retailerPage }) => {
  //   await homePage.goto();
  //   await homePage.openRetailer();
  //   await retailerPage.selectClientName(testData.clients.retailer.valid);
  //   expect(await retailerPage.isOutletListVisible()).toBe(true);
  // });

  // test('retailer sections display after selecting Retailer Outlet', async ({ homePage, retailerPage }) => {
  //   await homePage.goto();
  //   await homePage.openRetailer();
  //   await retailerPage.selectClientName(testData.clients.retailer.valid);
  //   await retailerPage.fillClientVisibleName(testData.profiles.retailer.clientVisibleName);
  //   await retailerPage.selectOutlet(testData.outlets.retailer.wal);
  //   expect(await retailerPage.isAuditRMASectionVisible()).toBe(true);
  //   expect(await retailerPage.isParentageSectionVisible()).toBe(true);
  //   expect(await retailerPage.isCRMAOutletSectionVisible()).toBe(true);
  // });

  // test('shows validation when Audit and CRMA Outlet options are not selected', async ({ homePage, retailerPage }) => {
  //   await homePage.goto();
  //   await homePage.openRetailer();
  //   await retailerPage.selectClientName(testData.clients.retailer.valid);
  //   await retailerPage.fillClientVisibleName(testData.profiles.retailer.clientVisibleName);
  //   await retailerPage.selectOutlet(testData.outlets.retailer.wal);
  //   await retailerPage.saveProfile();
  //   // expect(await retailerPage.errorAuditOption()).toContain(testData.errors.audit.required);
  //   expect(await retailerPage.errorCRMAOutlet()).toContain(testData.errors.crma.required);
  // });

  // test('retailer user cancels retailer profile form', async ({ homePage, retailerPage, page }) => {
  //   await homePage.goto();
  //   await homePage.openRetailer();
  //   await retailerPage.cancel();
  //   await expect(page).toHaveURL(/\/profile\/list$/);
  // });

});
