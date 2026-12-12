import { test as setup } from "@playwright/test";
import { LoginPage } from "../../pages/LoginPage";
import { validUser } from "../../test-data/users";

const authFile = "playwright/.auth/user.json";

setup("Authenticate user", async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigate();
  await loginPage.login(validUser.username, validUser.password);

  await page.waitForURL("**/dashboard/index");

  await page.context().storageState({ path: authFile });
});
