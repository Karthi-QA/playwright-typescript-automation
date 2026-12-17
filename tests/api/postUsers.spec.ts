import { test, expect } from "@playwright/test";

test("Verify POST user API", async ({ request }) => {
  // Request body
  const requestBody = {
    name: "Karthik",
    username: "karthik_qa",
    email: "karthik@example.com",
  };

  // Print request body
  console.log("Request Body:", JSON.stringify(requestBody, null, 2));

  // Send POST request
  const response = await request.post(
    "https://jsonplaceholder.typicode.com/users",
    {
      data: requestBody,
    },
  );

  // Get response body
  const responseBody = await response.json();

  // Print response
  console.log("Status Code:", response.status());
  console.log("Response Body:", JSON.stringify(responseBody, null, 2));

  // Validate status code
  expect(response.status()).toBe(201);

  // Validate response data
  expect(responseBody.name).toBe(requestBody.name);
  expect(responseBody.username).toBe(requestBody.username);
  expect(responseBody.email).toBe(requestBody.email);

  // Validate generated ID
  expect(responseBody.id).toBeTruthy();
});
