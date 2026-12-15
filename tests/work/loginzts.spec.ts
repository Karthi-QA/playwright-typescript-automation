import { test, expect } from "@playwright/test";

test("test", async ({ page }) => {
  await page.goto(
    "https://app-test.geoconcept.com/zToursolverNext/ts/trsolver/config",
  );

  await page
    .getByRole("textbox", { name: "Username" })
    .fill("karthikeyan.pa+premium@nomadia-group.com");
  await page.getByRole("textbox", { name: "Password" }).fill("Geoconcept@1");
  await page.getByRole("button", { name: "Sign in" }).click();
  await page.getByRole("link", { name: "Configuration" }).click();
  await page.getByRole("button", { name: "Account settings" }).click();
  await page.locator("#listboxdefaultCountry").getByRole("textbox").click();
  await page.getByRole("option", { name: "India", exact: true }).click();
  await page.getByRole("button", { name: "Save" }).click();
});
