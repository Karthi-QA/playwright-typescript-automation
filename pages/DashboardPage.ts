import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class DashboardPage extends BasePage {
  readonly dashboardHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.dashboardHeading = this.page.getByRole("heading", {
      name: "Dashboard",
    });
  }

  async navigate(): Promise<void> {
    await this.navigateTo(
      "https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index",
    );
  }
}
