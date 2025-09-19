import { Page, Locator } from '@playwright/test';

export abstract class PageComponent {
  protected page: Page;
  protected container: Locator;

  constructor(page: Page, containerSelector: string) {
    this.page = page;
    this.container = page.locator(containerSelector);
  }

  async isVisible(): Promise<boolean> {
    return await this.container.isVisible();
  }

  async waitForVisible(timeout: number = 30000): Promise<void> {
    await this.container.waitFor({ state: 'visible', timeout });
  }

  async click(): Promise<void> {
    await this.container.click();
  }

  async getText(): Promise<string> {
    return await this.container.textContent() || '';
  }
}

export class NavigationComponent extends PageComponent {
  private readonly homeLink: Locator;
  private readonly aboutLink: Locator;
  private readonly contactLink: Locator;
  private readonly loginLink: Locator;

  constructor(page: Page) {
    super(page, 'nav');
    this.homeLink = this.container.locator('a[href="/"]');
    this.aboutLink = this.container.locator('a[href="/about"]');
    this.contactLink = this.container.locator('a[href="/contact"]');
    this.loginLink = this.container.locator('a[href="/login"]');
  }

  async goHome(): Promise<void> {
    await this.homeLink.click();
  }

  async goToAbout(): Promise<void> {
    await this.aboutLink.click();
  }

  async goToContact(): Promise<void> {
    await this.contactLink.click();
  }

  async goToLogin(): Promise<void> {
    await this.loginLink.click();
  }
}

export class HeaderComponent extends PageComponent {
  private readonly logo: Locator;
  private readonly title: Locator;

  constructor(page: Page) {
    super(page, 'header');
    this.logo = this.container.locator('.logo');
    this.title = this.container.locator('h1');
  }

  async getTitle(): Promise<string> {
    return await this.title.textContent() || '';
  }

  async clickLogo(): Promise<void> {
    await this.logo.click();
  }
}

export class FooterComponent extends PageComponent {
  private readonly copyrightText: Locator;
  private readonly socialLinks: Locator;

  constructor(page: Page) {
    super(page, 'footer');
    this.copyrightText = this.container.locator('.copyright');
    this.socialLinks = this.container.locator('.social-links a');
  }

  async getCopyrightText(): Promise<string> {
    return await this.copyrightText.textContent() || '';
  }

  async getSocialLinksCount(): Promise<number> {
    return await this.socialLinks.count();
  }
}