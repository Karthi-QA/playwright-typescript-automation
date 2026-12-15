import { test, expect } from "@playwright/test";

test("test", async ({ page }) => {
  await page.goto(
    "https://app-test.geoconcept.com/zDeliveryNext/ts/trsolver/home",
  );

  await page
    .getByRole("textbox", { name: "Email Address" })
    .fill("kasinathan@geoconcept.com");
  await page.getByRole("textbox", { name: "Password" }).fill("Geoconcept@1");
  await page.getByRole("button", { name: "Sign in" }).click();
  await page.getByRole("link", { name: "Missions", exact: true }).click();
  await page
    .locator("#nrc-actions-menu-2-trigger")
    .getByRole("button", { name: "Actions" })
    .click();
  await page.getByRole("menuitem", { name: "Customize the list" }).click();
  await page.getByRole("listbox", { name: "Displayed columns ·" }).click();
  await page.getByRole("button", { name: "Remove (1)" }).click();
  await page.getByRole("button", { name: "Save" }).click();
});
