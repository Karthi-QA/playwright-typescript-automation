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
  await page.getByRole("menu", { name: "Open the user menu" }).click();

  await page.getByText("My preferences").click();
  await page.locator("#listboxtimeSystem").click();
  await page.getByRole("dialog", { name: "Preferences" }).click();
  await page.getByRole("button", { name: "Save", exact: true }).click();
});
