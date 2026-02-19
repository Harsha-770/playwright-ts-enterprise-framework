import { Page, Locator, expect } from '@playwright/test';

export abstract class BasePage {

  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate using baseURL from config
   */
  async navigateTo(path: string): Promise<void> {
    await this.page.goto(path);
    await this.page.waitForLoadState('domcontentloaded');
  }

  /**
   * Get page title
   */
  async getTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * Click element safely
   */
  async click(locator: Locator): Promise<void> {
    await locator.click();
  }

  /**
   * Fill input safely
   */
  async fill(locator: Locator, value: string): Promise<void> {
    await locator.fill(value);
  }

  /**
   * Generic visibility assertion
   */
  async expectVisible(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible();
  }

  /**
   * Verify URL contains value
   */
  async expectURLContains(value: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(value));
  }
}