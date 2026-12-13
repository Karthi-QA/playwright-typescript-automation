import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly requiredmessage: Locator;

  constructor(page: Page) {
    super(page);

    this.username = this.page.getByRole("textbox", { name: "Username" });
    this.password = this.page.getByRole("textbox", { name: "Password" });
    this.loginButton = this.page.getByRole("button", { name: "Login" });
    this.errorMessage = this.page.getByText("Invalid credentials");
    this.requiredmessage = this.page.getByText("Required", { exact: true });
  }

  async login(username: string, password: string): Promise<void> {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }

  async navigate(): Promise<void> {
    await this.navigateTo(
      "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
    );
  }
}
