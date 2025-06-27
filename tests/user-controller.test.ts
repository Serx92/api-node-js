// tests/api.spec.ts
import { test, expect } from '@playwright/test';
let baseURL: string = 'http://localhost:3000/users';

test.describe('User management API for empty users ', () => {

    test('GET / - should return empty when no users', async ({ request }) => {
        const response = await request.get(`${baseURL}`);
        expect(response.status()).toBe(200);
        const responseBody = await response.text()
        expect(responseBody).toBe('[]');
    });
});

test.describe('User management API for users are exist', () => {

    test.skip('GET /:id - should return a user by ID', async ({ request }) => {
        const response = await request.get(`${baseURL}` + "/10");
        expect(response.status()).toBe(200);
        const responseBody = await response.json()
        expect(response.status()).toBe(100);

    });

    test.skip('GET /:id - should return 404 if user not found', async ({ request }) => {
        const response = await request.get(`${baseURL}` + "/105");
        expect(response.status()).toBe(404);
    });

    test('POST / - should add a new user', async ({ request }) => {
        const response = await request.post(`${baseURL}`);
        expect(response.status()).toBe(201);
        const responseBody = await response.json()
        expect(responseBody.id).toBeDefined();
    });

    test('DELETE /:id - should delete a user by ID', async ({ request }) => {
        //creation of the user
        const responseUserCreation = await request.post(`${baseURL}`);
        expect(responseUserCreation.status()).toBe(201);
        const responseBodyUserCreation = await responseUserCreation.json()
        expect(responseBodyUserCreation.id).toBeDefined();
        const userId = responseBodyUserCreation.id

        //deleting of the user
        const response = await request.delete(`${baseURL}` + "/" + userId);
        expect(response.status()).toBe(200);
    });

    test('DELETE /:id - should return 404 if user not found', async ({ request }) => {
        //creation of the user
        const responseUserCreation = await request.post(`${baseURL}`);
        expect(responseUserCreation.status()).toBe(201);
        const responseBodyUserCreation = await responseUserCreation.json()
        expect(responseBodyUserCreation.id).toBeDefined();
        const userId = responseBodyUserCreation.id

        //deleting of the user
        const responseDeleteUser = await request.delete(`${baseURL}` + "/" + userId);
        expect(responseDeleteUser.status()).toBe(200);
        //deleting of the user with same id
        const responseDeleteUserId = await request.delete(`${baseURL}` + "/" + userId);
        expect(responseDeleteUserId.status()).toBe(404);
    });


});
