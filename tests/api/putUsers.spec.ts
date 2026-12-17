import { test, expect } from "@playwright/test";

test("Verify PUT user API", async ({ request }) => {
  const requestBody = {
    name: "Karthik Updated",
    username: "karthik_automation",
    email: "updated@example.com",
  };

  console.log("Request Body:", JSON.stringify(requestBody, null, 2));

  // Send PUT request
  const response = await request.put(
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

  // Validate updated details
  expect(responseBody.id).toBe(1);
  expect(responseBody.name).toBe(requestBody.name);
  expect(responseBody.username).toBe(requestBody.username);
  expect(responseBody.email).toBe(requestBody.email);
});
