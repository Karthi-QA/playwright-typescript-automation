import { test, expect } from "@playwright/test";

test("Verify DELETE user API", async ({ request }) => {
  // Send DELETE request
  const response = await request.delete(
    "https://jsonplaceholder.typicode.com/users/1",
  );

  // Print status code
  console.log("Status Code:", response.status());

  // Get response body
  const responseBody = await response.json();

  // Print response body
  console.log("Response Body:", responseBody);

  // Validate status code
  expect(response.status()).toBe(200);

  // Validate empty response body
  expect(responseBody).toEqual({});
});
