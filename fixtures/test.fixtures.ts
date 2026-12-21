import { test as base } from "@playwright/test";
import { validUser } from "../test-data/users";

import { LoginPage } from "../pages/LoginPage";
import { DashboardPage } from "../pages/DashboardPage";

type MyFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  loggedInPage: DashboardPage;
  testLogger: void;
};

export const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  dashboardPage: async ({ page }, use) => {
    const dashboardPage = new DashboardPage(page);
    await use(dashboardPage);
  },

  loggedInPage: async ({ loginPage, dashboardPage }, use) => {
    await loginPage.navigate();
    await loginPage.login(validUser.username, validUser.password);

    console.log("Login successful:", loginPage.getPage().url());

    await use(dashboardPage);

    // Teardown
    await dashboardPage.logout();
  },

  testLogger: [
    async ({}, use, testInfo) => {
      console.log(`STARTED: ${testInfo.title}`);

      await use();

      console.log(`FINISHED: ${testInfo.title}`);
      console.log(`STATUS: ${testInfo.status}`);
      console.log(`DURATION: ${testInfo.duration} ms`);
    },
    { auto: true },
  ],
});

export { expect } from "@playwright/test";
