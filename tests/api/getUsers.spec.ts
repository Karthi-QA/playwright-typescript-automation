import { test, expect } from "../../fixtures/api.fixtures";

test("Verify GET user API", async ({ userAPI }) => {
  const response = await userAPI.getUser(1);

  // Print status code
  console.log("Status Code:", response.status());

  // Validate status code
  expect(response.status()).toBe(200);

  // Get response body
  const responseBody = await response.json();

  // Print response body
  console.log("Response Body:", JSON.stringify(responseBody, null, 2));

  // Validate response data
  expect(responseBody.id).toBe(1);
  expect(responseBody.name).toBe("Leanne Graham");
  expect(responseBody.username).toBe("Bret");
});
