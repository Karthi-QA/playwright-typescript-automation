import { test, expect } from "@playwright/test";

test("Verify GET user API", async ({ request }) => {
  const response = await request.get(
    "https://jsonplaceholder.typicode.com/users/1",
  );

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
