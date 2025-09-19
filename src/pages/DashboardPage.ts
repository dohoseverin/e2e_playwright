import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {
  private readonly welcomeMessage: Locator;
  private readonly userMenu: Locator;
  private readonly logoutButton: Locator;
  private readonly profileLink: Locator;
  private readonly settingsLink: Locator;
  private readonly sidebarMenu: Locator;
  private readonly mainContent: Locator;

  constructor(page: Page) {
    super(page);
    this.welcomeMessage = page.locator('.welcome-message');
    this.userMenu = page.locator('.user-menu');
    this.logoutButton = page.locator('text=Logout');
    this.profileLink = page.locator('a[href="/profile"]');
    this.settingsLink = page.locator('a[href="/settings"]');
    this.sidebarMenu = page.locator('.sidebar');
    this.mainContent = page.locator('.main-content');
  }

  async navigateToDashboard(): Promise<void> {
    await this.navigateTo('/dashboard');
  }

  async getWelcomeMessage(): Promise<string> {
    return await this.welcomeMessage.textContent() || '';
  }

  async clickUserMenu(): Promise<void> {
    await this.userMenu.click();
  }

  async logout(): Promise<void> {
    await this.clickUserMenu();
    await this.logoutButton.click();
  }

  async goToProfile(): Promise<void> {
    await this.profileLink.click();
  }

  async goToSettings(): Promise<void> {
    await this.settingsLink.click();
  }

  async isUserMenuVisible(): Promise<boolean> {
    return await this.userMenu.isVisible();
  }

  async isSidebarVisible(): Promise<boolean> {
    return await this.sidebarMenu.isVisible();
  }

  async isMainContentVisible(): Promise<boolean> {
    return await this.mainContent.isVisible();
  }

  async getSidebarMenuItems(): Promise<string[]> {
    const menuItems = await this.sidebarMenu.locator('a').all();
    const itemTexts: string[] = [];

    for (const item of menuItems) {
      const text = await item.textContent();
      if (text) {
        itemTexts.push(text.trim());
      }
    }

    return itemTexts;
  }
}