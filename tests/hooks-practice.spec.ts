import { test, expect } from "@playwright/test";
import { DashboardPage } from "../pages/DashboardPage";
import { LoginPage } from "../pages/LoginPage";
import { validUser } from "../test-data/users";

let loginPage: LoginPage;
let dashboardPage: DashboardPage;

test.describe("Hooks Practice", () => {
  test.beforeEach(async ({ page }) => {
    console.log("Before Each Test");
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);

    await loginPage.navigate();
    await loginPage.login(validUser.username, validUser.password);
  });

  test("Verify dashboard is displayed", async ({}) => {
    await expect(dashboardPage.dashboardHeading).toBeVisible();
  });

  test("User dropdown is displayed", async ({}) => {
    await expect(dashboardPage.userDropdown).toBeVisible();
  });

  test.afterEach(async ({ page }) => {
    console.log(test.info().title + " - is completed");
  });
});
