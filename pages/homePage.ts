import { Page, Locator, expect } from '@playwright/test';
import envConfig from '../config/env';
import { BasePage } from './basePage';

export class HomePage extends BasePage {
  readonly page: Page;
  readonly profileMenu: Locator;
  readonly addNewProfileButton: Locator;
  readonly manufacturerOption: Locator;
  readonly retailerOption: Locator;
  readonly circanaOption: Locator;
  readonly geographyLink: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;
    this.profileMenu = page.getByRole('link', { name: /profiles/i });
    this.addNewProfileButton = page.getByRole('button', { name: /add new profile/i });
    this.manufacturerOption = page.getByRole('button', { name: /select manufacturer/i });
    this.retailerOption = page.getByRole('button', { name: /select retailer/i });
    this.circanaOption = page.getByRole('button', { name: /select circana profile/i });
    this.geographyLink = page.getByRole('link', { name: /geography/i });
  }

  async goto(): Promise<void> {
    const targetUrl = envConfig.applicationUrl || '/';

    await this.page.goto(targetUrl, { waitUntil: 'domcontentloaded' });
    console.log('Current URL:', this.page.url());
  }

  async navigateToApplication(): Promise<void> {
    const menuLeft = this.page.locator('a#menu-left');
    await expect(menuLeft).toBeVisible({ timeout: 30000 });
    await menuLeft.click();

    const appsButton = this.page.locator("//a[text()='Apps']");
    await expect(appsButton).toBeVisible({ timeout: 30000 });
    await appsButton.click();

    const geographyButton = envConfig.name === 'qa'
      ? this.page.locator('#menu-Geography-Builder(qa)').first()
      : this.page.locator('#menu-Geography-Builder').first();

    await expect(geographyButton).toBeVisible({ timeout: 30000 });
    await geographyButton.click();
  }

  async title(): Promise<string> {
    return this.page.title();
  }

  async openProfiles(): Promise<void> {
    console.log('Before opening profile menu, current URL:', this.page.url());
    await this.profileMenu.click();
  }

  async openManufacturers(): Promise<void> {
    await this.openProfiles();
    await this.addNewProfileButton.click();
    await this.manufacturerOption.click();
  }

  async openRetailer(): Promise<void> {
    await this.openProfiles();
    await this.addNewProfileButton.click();
    await this.retailerOption.click();
  }

  async openCircana(): Promise<void> {
    await this.openProfiles();
    await this.addNewProfileButton.click();
    await this.circanaOption.click();
  }

  async openGeography(): Promise<void> {
    await this.geographyLink.click();
  }
}
