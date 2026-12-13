import { test, expect } from "@playwright/test";

test.beforeAll(async () => {
  console.log("Before All Tests");
});

test.beforeEach(async ({ page }) => {
  console.log("Before Each Test");
});

test("Test Case 1", async ({ page }) => {
  console.log("Executing Test Case 1");
});

test("Test Case 2", async ({ page }) => {
  console.log("Executing Test Case 2");
});

test.afterEach(async ({ page }) => {
  console.log("After Each Test");
});

test.afterAll(async () => {
  console.log("After All Tests");
});
