import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  private readonly headerTitle: Locator;
  private readonly navigationMenu: Locator;
  private readonly loginLink: Locator;
  private readonly registerLink: Locator;
  private readonly aboutLink: Locator;
  private readonly contactLink: Locator;
  private readonly heroSection: Locator;

  constructor(page: Page) {
    super(page);
    this.headerTitle = page.locator('h1');
    this.navigationMenu = page.locator('nav');
    this.loginLink = page.locator('a[href="/login"]');
    this.registerLink = page.locator('a[href="/register"]');
    this.aboutLink = page.locator('a[href="/about"]');
    this.contactLink = page.locator('a[href="/contact"]');
    this.heroSection = page.locator('.hero-section');
  }

  async navigateToHome(): Promise<void> {
    await this.navigateTo('/');
  }

  async getHeaderTitle(): Promise<string> {
    return await this.headerTitle.textContent() || '';
  }

  async clickLogin(): Promise<void> {
    await this.loginLink.click();
  }

  async clickRegister(): Promise<void> {
    await this.registerLink.click();
  }

  async clickAbout(): Promise<void> {
    await this.aboutLink.click();
  }

  async clickContact(): Promise<void> {
    await this.contactLink.click();
  }

  async isNavigationVisible(): Promise<boolean> {
    return await this.navigationMenu.isVisible();
  }

  async isHeroSectionVisible(): Promise<boolean> {
    return await this.heroSection.isVisible();
  }

  async getAllNavigationLinks(): Promise<string[]> {
    const links = await this.navigationMenu.locator('a').all();
    const linkTexts: string[] = [];

    for (const link of links) {
      const text = await link.textContent();
      if (text) {
        linkTexts.push(text.trim());
      }
    }

    return linkTexts;
  }
}