import { test, expect } from "../../fixtures/api.fixtures";

test("Verify OrangeHRM employee API", async ({ userAPI }) => {
  const response = await userAPI.getOrangeHRMEmployee(1);

  console.log("Status Code:", response.status());

  const responseBody = await response.json();

  console.log("Response Body:", responseBody);

  expect(response.status()).toBe(200);

  expect(responseBody.data.empNumber).toBe(1);
  expect(responseBody.data.firstName).toBe("Orange");
  expect(responseBody.data.lastName).toBe("Test");
  expect(responseBody.data.employeeId).toBe("0001");
});
