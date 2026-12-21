import { test, expect } from "../../fixtures/test.fixtures";

test("Verify advanced locators", async ({ loggedInPage }) => {
  const page = loggedInPage.getPage();

  console.log("Current URL:", page.url());

  await expect(loggedInPage.dashboardHeading).toBeVisible();

  await loggedInPage.navigateTo(
    "https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList",
  );

  console.log("PIM URL:", page.url());

  const filterSection = page.locator(".oxd-table-filter");
  await expect(filterSection).toBeVisible();
  page.pause();

  const employeeRows = page.locator(".oxd-table-card");

  console.log("Current URL:", page.url());

  const tableBody = page.locator(".oxd-table-body");

  await expect(tableBody).toBeVisible();

  console.log("Table content:", await tableBody.innerText());

  console.log("Employee count:", await employeeRows.count());

  const employeeCount = await employeeRows.count();

  console.log(`Total employees: ${employeeCount}`);
  // Print the first employee row's text
  const firstEmployee = await employeeRows.first().innerText();

  console.log("First employee details:", firstEmployee);
});
