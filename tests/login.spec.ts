import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { DashboardPage } from "../pages/DashboardPage";
import {
  validUser,
  invalidUsername,
  invalidPassword,
  emptyCredentials,
  emptyUsername,
  emptyPassword,
} from "../test-data/users";

test.describe("OrangeHRM Login Tests", () => {
  test("Verify successful login", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.navigate();
    await expect(loginPage.loginButton).toBeHidden();
    await loginPage.login(validUser.username, validUser.password);

    await expect(dashboardPage.dashboardHeading).toBeVisible();
  });

  test("Verify login with invalid username", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login(invalidUsername.username, invalidUsername.password);

    await expect(loginPage.errorMessage).toBeVisible();
  });

  test("Verify login with invalid password", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login(invalidPassword.username, invalidPassword.password);

    await expect(loginPage.errorMessage).toBeVisible();
  });

  test("Verify login with empty credentials", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login(emptyCredentials.username, emptyCredentials.password);

    await expect(loginPage.requiredmessage).toHaveCount(2);
  });

  test("Verify login with empty username", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login(emptyUsername.username, emptyUsername.password);

    await expect(loginPage.requiredmessage).toHaveCount(1);
  });

  test("Verify login with empty password", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login(emptyPassword.username, emptyPassword.password);

    await expect(loginPage.requiredmessage).toHaveCount(1);
  });

  test("Verify successful logout", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.navigate();
    await loginPage.login(validUser.username, validUser.password);

    await expect(dashboardPage.dashboardHeading).toBeVisible();

    await dashboardPage.logout();

    await expect(loginPage.loginButton).toBeVisible();
  });
});
