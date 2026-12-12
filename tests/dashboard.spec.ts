import { test, expect } from "@playwright/test";
import { DashboardPage } from "../pages/DashboardPage";

test("Verify dashboard access using saved authentication", async ({ page }) => {
  const dashboardPage = new DashboardPage(page);

  await page.goto(
    "https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index",
  );
  await expect(dashboardPage.dashboardHeading).toBeVisible();
});
