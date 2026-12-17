import { test, expect } from "@playwright/test";

test("Verify API response validations", async ({ request }) => {
  const startTime = Date.now();

  const response = await request.get(
    "https://jsonplaceholder.typicode.com/users/1",
  );

  const endTime = Date.now();

  const responseTime = endTime - startTime;

  const responseBody = await response.json();
  const headers = response.headers();

  // Print response details
  console.log("Status Code:", response.status());
  console.log("Response Time:", responseTime, "ms");
  console.log("Response Body:", JSON.stringify(responseBody, null, 2));
  console.log("Content Type:", headers["content-type"]);

  // Status validation
  expect(response.status()).toBe(200);
  expect(response.ok()).toBeTruthy();

  // Body validation
  expect(responseBody.id).toBe(1);
  expect(responseBody.name).toBe("Leanne Graham");
  expect(responseBody.email).toContain("@");

  // Nested JSON validation
  expect(responseBody.address.city).toBe("Gwenborough");
  expect(responseBody.company.name).toBe("Romaguera-Crona");

  // Header validation
  expect(headers["content-type"]).toContain("application/json");

  // Basic response time check
  expect(responseTime).toBeLessThan(5000);
});
