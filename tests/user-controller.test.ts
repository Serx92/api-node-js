// tests/user-controller.test.ts
import { test, expect } from "@playwright/test";
import { StatusCodes } from "http-status-codes";

const baseURL = "http://localhost:3000/users";

test.describe("User management API for users are exist", () => {
  test("GET /:id - should return a user by ID", async ({ request }) => {
    const createResponse = await request.post(baseURL);
    expect(createResponse.status()).toBe(StatusCodes.CREATED);
    const createdUser = await createResponse.json();
    const userId = createdUser.id;
    const response = await request.get(`${baseURL}/${userId}`);
    expect(response.status()).toBe(StatusCodes.OK);
    const responseBody = await response.json();
    expect(responseBody.id).toBe(userId);
  });

  test("GET /:id - should return 404 if user not found", async ({
    request,
  }) => {
    const response = await request.get(`${baseURL}/99999`);
    expect(response.status()).toBe(StatusCodes.NOT_FOUND);
  });

  test("POST / - should add a new user", async ({ request }) => {
    const response = await request.post(baseURL);
    expect(response.status()).toBe(StatusCodes.CREATED);

    const responseBody = await response.json();
    expect(responseBody.id).toBeDefined();
  });

  test("DELETE /:id - should delete a user by ID", async ({ request }) => {
    const createResponse = await request.post(baseURL);
    expect(createResponse.status()).toBe(StatusCodes.CREATED);
    const userId = (await createResponse.json()).id;
    const deleteResponse = await request.delete(`${baseURL}/${userId}`);
    expect(deleteResponse.status()).toBe(StatusCodes.OK);
  });

  test("DELETE /:id - should return 404 if user not found", async ({
    request,
  }) => {
    const createResponse = await request.post(baseURL);
    expect(createResponse.status()).toBe(StatusCodes.CREATED);
    const userId = (await createResponse.json()).id;

    const deleteFirst = await request.delete(`${baseURL}/${userId}`);
    expect(deleteFirst.status()).toBe(StatusCodes.OK);

    const deleteSecond = await request.delete(`${baseURL}/${userId}`);
    expect(deleteSecond.status()).toBe(StatusCodes.NOT_FOUND);
  });
});
