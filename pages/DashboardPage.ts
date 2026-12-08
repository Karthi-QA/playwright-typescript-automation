import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class DashboardPage extends BasePage {
  readonly dashboardHeading: Locator;
  readonly userDropdown: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.dashboardHeading = this.page.getByRole("heading", {
      name: "Dashboard",
    });
    this.userDropdown = this.page.locator("li.oxd-userdropdown");
    this.logoutButton = this.page.getByRole("menuitem", { name: "Logout" });
  }

  async navigate(): Promise<void> {
    await this.navigateTo(
      "https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index",
    );
  }

  async logout(): Promise<void> {
    await this.userDropdown.click();
    await this.logoutButton.click();
  }
}
