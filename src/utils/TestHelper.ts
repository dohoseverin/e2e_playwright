import { Page } from '@playwright/test';

export class TestHelper {
  static async waitForNetworkIdle(page: Page, timeout: number = 30000): Promise<void> {
    await page.waitForLoadState('networkidle', { timeout });
  }

  static async clearAndFill(page: Page, selector: string, value: string): Promise<void> {
    await page.locator(selector).clear();
    await page.locator(selector).fill(value);
  }

  static async scrollToElement(page: Page, selector: string): Promise<void> {
    await page.locator(selector).scrollIntoViewIfNeeded();
  }

  static async waitForElementToBeVisible(page: Page, selector: string, timeout: number = 30000): Promise<void> {
    await page.locator(selector).waitFor({ state: 'visible', timeout });
  }

  static async waitForElementToBeHidden(page: Page, selector: string, timeout: number = 30000): Promise<void> {
    await page.locator(selector).waitFor({ state: 'hidden', timeout });
  }

  static async getRandomEmail(): Promise<string> {
    const timestamp = Date.now();
    return `test.user.${timestamp}@example.com`;
  }

  static async getRandomString(length: number = 10): Promise<string> {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
  }

  static async sleep(milliseconds: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, milliseconds));
  }

  static async getCurrentTimestamp(): Promise<string> {
    return new Date().toISOString();
  }

  static async takeFullPageScreenshot(page: Page, name: string): Promise<void> {
    await page.screenshot({
      path: `screenshots/${name}-${Date.now()}.png`,
      fullPage: true
    });
  }
}