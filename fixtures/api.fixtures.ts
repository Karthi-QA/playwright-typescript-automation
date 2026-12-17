import { test as base } from "@playwright/test";
import { UserAPI } from "../api/usersAPI";

type APIFixtures = {
  userAPI: UserAPI;
};

export const test = base.extend<APIFixtures>({
  userAPI: async ({ request }, use) => {
    const userAPI = new UserAPI(request);

    await use(userAPI);
  },
});

export { expect } from "@playwright/test";
