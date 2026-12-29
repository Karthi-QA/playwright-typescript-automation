import { test, expect } from "../fixtures/test.fixtures";
// import { test, expect } from "@playwright/test";
// import { LoginPage } from "../pages/LoginPage";
// import { DashboardPage } from "../pages/DashboardPage";
import {
  validUser,
  invalidUsername,
  invalidPassword,
  emptyCredentials,
  emptyUsername,
  emptyPassword,
} from "../test-data/users";

test.describe("OrangeHRM Login Tests", () => {
  test(
    "Verify successful login",
    { tag: "@smoke" },
    async ({ loginPage, dashboardPage }) => {
      await loginPage.navigate();

      await loginPage.login(validUser.username, validUser.password);

      await expect(dashboardPage.dashboardHeading).toBeVisible();
    },
  );

  test("Verify login with invalid username", async ({ loginPage }) => {
    await loginPage.navigate();
    await loginPage.login(invalidUsername.username, invalidUsername.password);

    await expect(loginPage.errorMessage).toBeVisible();
  });

  test("Verify login with invalid password", async ({ loginPage }) => {
    await loginPage.navigate();
    await loginPage.login(invalidPassword.username, invalidPassword.password);

    await expect(loginPage.errorMessage).toBeVisible();
  });

  test("Verify login with empty credentials", async ({ loginPage }) => {
    await loginPage.navigate();
    await loginPage.login(emptyCredentials.username, emptyCredentials.password);

    await expect(loginPage.requiredmessage).toHaveCount(2);
  });

  test("Verify login with empty username", async ({ loginPage }) => {
    await loginPage.navigate();
    await loginPage.login(emptyUsername.username, emptyUsername.password);

    await expect(loginPage.requiredmessage).toHaveCount(1);
  });

  test("Verify login with empty password", async ({ loginPage }) => {
    await loginPage.navigate();
    await loginPage.login(emptyPassword.username, emptyPassword.password);

    await expect(loginPage.requiredmessage).toHaveCount(1);
  });

  test(
    "Verify successful logout",
    { tag: "@smoke" },
    async ({ loginPage, dashboardPage }) => {
      await loginPage.navigate();
      await loginPage.login(validUser.username, validUser.password);

      await expect(dashboardPage.dashboardHeading).toBeVisible();

      await dashboardPage.logout();

      await expect(loginPage.loginButton).toBeVisible();
    },
  );

  test("Understand Playwright built-in fixtures", async ({
    browser,
    context,
    page,
  }) => {
    console.log("Browser:", browser.browserType().name());
    console.log("Context available:", !!context);
    console.log("Page available:", !!page);

    await page.goto("https://opensource-demo.orangehrmlive.com/");

    console.log("Page URL:", page.url());
  });

  test("Verify logged-in user can access dashboard", async ({
    loggedInPage,
  }) => {
    await expect(loggedInPage.dashboardHeading).toBeVisible();
  });

  test("Verify login error using or locator", async ({ page }) => {
    // Navigate to OrangeHRM login page
    await page.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
    );

    // Enter invalid credentials
    await page.locator('input[name="username"]').fill("InvalidUser");
    await page.locator('input[name="password"]').fill("InvalidPassword");

    // Click Login
    await page.locator('button[type="submit"]').click();

    // Define possible notification locators
    const invalidCredentials = page.getByText("Invalid credentials");
    const requiredMessage = page.getByText("Required");

    // Combine both locators using OR
    const notification = invalidCredentials.or(requiredMessage);

    // Verify that at least one matching notification is visible
    await expect(notification.first()).toBeVisible();
    console.log(await notification.count());

    console.log(
      "Notification detected: " + (await notification.first().innerText()),
    );
    console.log("Notification count: " + (await notification.count()));
  });
});
