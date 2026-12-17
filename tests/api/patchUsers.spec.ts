import { test, expect } from "@playwright/test";

test("Verify PATCH user API", async ({ request }) => {
  const requestBody = {
    email: "karthik_new@example.com",
  };

  console.log("Request Body:", JSON.stringify(requestBody, null, 2));

  // Send PATCH request
  const response = await request.patch(
    "https://jsonplaceholder.typicode.com/users/1",
    {
      data: requestBody,
    },
  );

  const responseBody = await response.json();

  console.log("Status Code:", response.status());
  console.log("Response Body:", JSON.stringify(responseBody, null, 2));

  // Validate status code
  expect(response.status()).toBe(200);

  // Validate updated email
  expect(responseBody.email).toBe(requestBody.email);

  // Validate user ID
  expect(responseBody.id).toBe(1);
});
