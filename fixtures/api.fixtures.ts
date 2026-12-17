import { test as base, expect } from "@playwright/test";
import { UserAPI } from "../api/usersAPI";
import { LoginPage } from "../pages/LoginPage";
import { DashboardPage } from "../pages/DashboardPage";
import { validUser } from "../test-data/users";

type APIFixtures = {
  userAPI: UserAPI;
};

export const test = base.extend<APIFixtures>({
  userAPI: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.navigate();
    await loginPage.login(validUser.username, validUser.password);
    await expect(dashboardPage.dashboardHeading).toBeVisible();
    const apiRequest = page.context().request;
    const userAPI = new UserAPI(apiRequest);

    await use(userAPI);

    await dashboardPage.logout();
  },
});

export { expect };
