import { APIRequestContext } from "@playwright/test";

export class UserAPI {
  private request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async getUser(userId: number) {
    return await this.request.get(`/users/${userId}`);
  }

  async createUser(requestBody: object) {
    return await this.request.post("/users", {
      data: requestBody,
    });
  }

  async updateUser(userId: number, requestBody: object) {
    return await this.request.put(`/users/${userId}`, {
      data: requestBody,
    });
  }

  async patchUser(userId: number, requestBody: object) {
    return await this.request.patch(`/users/${userId}`, {
      data: requestBody,
    });
  }

  async deleteUser(userId: number) {
    return await this.request.delete(`/users/${userId}`);
  }

  async getOrangeHRMEmployee(employeeId: number) {
    return await this.request.get(
      `https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/pim/employees/${employeeId}`,
    );
  }
}
