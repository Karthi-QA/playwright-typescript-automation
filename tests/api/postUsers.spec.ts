import { test, expect } from "../../fixtures/api.fixtures";
import { UserAPI } from "../../api/usersAPI";

test("Verify POST user API", async ({ userAPI }) => {
  // Request body
  const requestBody = {
    name: "Karthik",
    username: "karthik_qa",
    email: "karthik@example.com",
  };

  // Send POST request
  const response = await userAPI.createUser(requestBody);

  // Get response body
  const responseBody = await response.json();

  // Print response
  console.log("Request Body:", JSON.stringify(requestBody, null, 2));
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
