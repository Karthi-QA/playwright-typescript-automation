import { test, expect } from "../../fixtures/test.fixtures";

test("Verify advanced locators", async ({ loggedInPage }) => {
  // Get the Playwright Page object from our custom fixture
  const page = loggedInPage.getPage();

  // Verify successful login
  await expect(loggedInPage.dashboardHeading).toBeVisible();

  // Navigate to Employee List
  await loggedInPage.navigateTo(
    "https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList",
  );

  // Verify employee filter section
  const filterSection = page.locator(".oxd-table-filter");
  await expect(filterSection).toBeVisible();

  // ---------------------------------------------
  // 1. Combine locators using and()
  // ---------------------------------------------

  const buttons = page.locator("button");
  const iconButtons = page.locator(".oxd-icon-button");

  const matchingButtons = buttons.and(iconButtons);

  console.log("Matching buttons:", await matchingButtons.count());

  await expect(matchingButtons.first()).toBeVisible();

  // ---------------------------------------------
  // 2. Locate employee rows
  // ---------------------------------------------

  const employeeRows = page.locator(".oxd-table-card");

  // Wait for employee rows
  await expect(employeeRows.first()).toBeVisible();

  // Count employee rows
  const employeeCount = await employeeRows.count();
  console.log("Total employees:", employeeCount);

  // ---------------------------------------------
  // 3. evaluate() - Retrieve first row text
  // ---------------------------------------------

  const firstEmployee = employeeRows.first();

  const employeeText = await firstEmployee.evaluate((element) => {
    return element.textContent;
  });

  console.log("First employee:", employeeText);

  // ---------------------------------------------
  // 4. evaluateAll() - Retrieve all row texts
  // ---------------------------------------------

  const employeeNames = await employeeRows.evaluateAll((rows) => {
    return rows.map((row) => row.textContent?.trim());
  });

  console.log("Employee rows:", employeeNames);

  // ---------------------------------------------
  // 5. Combine scoped locators using and()
  // ---------------------------------------------

  const rowButtons = employeeRows.locator("button");

  const matchingEditButtons = rowButtons.and(iconButtons);

  console.log(
    "Matching buttons inside employee rows:",
    await matchingEditButtons.count(),
  );

  await expect(matchingEditButtons.first()).toBeVisible();

  // ---------------------------------------------
  // 6. Select the first available employee row
  // ---------------------------------------------

  const targetEmployee = employeeRows.first();

  await expect(targetEmployee).toBeVisible();

  console.log("Matching employees:", await targetEmployee.count());

  // ---------------------------------------------
  // 7. Locate Edit button using :has()
  // ---------------------------------------------

  const editButton = targetEmployee.locator("button:has(i.bi-pencil-fill)");

  await expect(editButton).toHaveCount(1);
  await expect(editButton).toBeVisible();

  console.log("Edit button count:", await editButton.count());

  // ---------------------------------------------
  // 8. Filter rows using has
  // ---------------------------------------------

  const editButtonLocator = page.locator("button:has(i.bi-pencil-fill)");

  const editableRows = employeeRows.filter({
    has: editButtonLocator,
  });

  console.log("Rows with Edit button:", await editableRows.count());

  await expect(editableRows.first()).toBeVisible();

  // ---------------------------------------------
  // 9. Combine filters using has
  // ---------------------------------------------

  const targetRow = targetEmployee.filter({
    has: editButtonLocator,
  });

  await expect(targetRow).toHaveCount(1);

  console.log("Matching rows:", await targetRow.count());

  // ---------------------------------------------
  // 10. Click Edit and verify navigation
  // ---------------------------------------------

  const targetEditButton = targetRow.locator("button:has(i.bi-pencil-fill)");

  await expect(targetEditButton).toBeVisible();

  await targetEditButton.click();

  await expect(page).toHaveURL(/\/pim\/viewPersonalDetails\/empNumber\/\d+/);

  await expect(
    page.getByRole("heading", { name: "Personal Details" }),
  ).toBeVisible();

  console.log("URL after clicking Edit:", page.url());
});
