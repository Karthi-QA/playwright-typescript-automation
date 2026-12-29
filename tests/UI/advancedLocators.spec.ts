import { test, expect } from "../../fixtures/test.fixtures";

test("Verify advanced locators", async ({ loggedInPage }) => {
  // Get the Playwright Page object from our custom fixture
  const page = loggedInPage.getPage();

  // Verify that login was successful
  await expect(loggedInPage.dashboardHeading).toBeVisible();

  // Navigate to the Employee List page
  await loggedInPage.navigateTo(
    "https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList",
  );

  // Verify that the employee filter section is visible
  const filterSection = page.locator(".oxd-table-filter");
  await expect(filterSection).toBeVisible();

  // Locate buttons using their HTML tag
  const buttons = page.locator("button");

  // Locate elements using the CSS class
  const iconButtons = page.locator(".oxd-icon-button");

  // Combine both conditions using and()
  const matchingButtons = buttons.and(iconButtons);

  // Print the number of matching buttons
  console.log("Matching buttons:", await matchingButtons.count());

  // Verify that matching buttons exist
  await expect(matchingButtons.first()).toBeVisible();

  // Locate all employee rows
  const employeeRows = page.locator(".oxd-table-card");

  const firstEmployee = page.locator(".oxd-table-card").first();

  const employeeText = await firstEmployee.evaluate((element) => {
    return element.textContent;
  });

  console.log("First employee:", employeeText);

  const employeeNames = await page
    .locator(".oxd-table-card")
    .evaluateAll((rows) => {
      return rows.map((row) => row.textContent?.trim());
    });

  console.log("Employee rows:", employeeNames);

  // Locate buttons inside employee rows
  const rowButtons = employeeRows.locator("button");

  // Combine both locators
  const matchingEditButtons = rowButtons.and(iconButtons);

  // Print matching button count
  console.log(
    "Matching buttons inside employee rows:",
    await matchingEditButtons.count(),
  );

  // Wait until employee rows are available
  await expect(employeeRows.first()).toBeVisible();

  // // Get the first employee row
  // const firstEmployee = employeeRows.first();

  // // Get the second employee row
  // const secondEmployee = employeeRows.nth(1);

  // // Get the third employee row
  // const thirdEmployee = employeeRows.nth(2);

  // // Get the last employee row
  // const lastEmployee = employeeRows.last();

  // // Print employee details
  // console.log("First Employee:", await firstEmployee.innerText());
  // console.log("Second Employee:", await secondEmployee.innerText());
  // console.log("Third Employee:", await thirdEmployee.innerText());
  // console.log("Last Employee:", await lastEmployee.innerText());

  // Wait until the employee table has at least one visible row
  await expect(employeeRows.first()).toBeVisible();

  // Count the total employee rows
  const employeeCount = await employeeRows.count();
  console.log("Total employees:", employeeCount);

  // --------------------------------------------------
  // 1. Filter employee row using hasText
  // --------------------------------------------------

  // Find the row containing the employee name Amelia Brown
  // const targetEmployee = employeeRows.filter({
  //   hasText: "Amelia Brown",
  // });
  const targetEmployee = employeeRows.first();

  // Verify that exactly one employee row matches
  await expect(targetEmployee).toHaveCount(1);

  console.log("Matching employees:", await targetEmployee.count());

  // --------------------------------------------------
  // 2. Locate the Edit button inside the employee row
  // --------------------------------------------------

  // Identify the Edit button using its child pencil icon
  const editButton = targetEmployee.locator("button:has(i.bi-pencil-fill)");

  // Verify that exactly one Edit button exists in this row
  await expect(editButton).toHaveCount(1);
  await expect(editButton).toBeVisible();

  console.log("Edit button count:", await editButton.count());

  // --------------------------------------------------
  // 3. Filter rows using the has option
  // --------------------------------------------------

  // Locate buttons containing the pencil icon
  const editButtonLocator = page.locator("button:has(i.bi-pencil-fill)");

  // Find employee rows that contain an Edit button
  const editableRows = employeeRows.filter({
    has: editButtonLocator,
  });

  console.log("Rows with Edit button:", await editableRows.count());

  // Verify that at least one editable row is visible
  await expect(editableRows.first()).toBeVisible();

  // --------------------------------------------------
  // 4. Combine hasText and has filters
  // --------------------------------------------------

  // Find the employee row that:
  // - Contains the text Amelia Brown
  // - Contains an Edit button
  const targetRow = employeeRows
    .filter({ hasText: "Amelia Brown" })
    .filter({ has: editButtonLocator });

  // Verify that only one row matches both conditions
  await expect(targetRow).toHaveCount(1);

  console.log("Matching rows:", await targetRow.count());

  // --------------------------------------------------
  // 5. Click Edit and verify navigation
  // --------------------------------------------------

  // Locate the Edit button specifically inside the verified row
  const targetEditButton = targetRow.locator("button:has(i.bi-pencil-fill)");

  await expect(targetEditButton).toBeVisible();

  // Click the Edit button
  await targetEditButton.click();

  // Verify navigation to the employee's Personal Details page
  await expect(page).toHaveURL(/\/pim\/viewPersonalDetails\/empNumber\/\d+/);

  // Verify that the Personal Details heading is visible
  await expect(
    page.getByRole("heading", { name: "Personal Details" }),
  ).toBeVisible();

  console.log("URL after clicking Edit:", page.url());
});
