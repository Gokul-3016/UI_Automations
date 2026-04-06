// reqres.spec.js
const { test, expect } = require('@playwright/test');

/**
 * BEGINNER'S NOTE: 
 * In Playwright API testing, we use the 'request' object provided by the test runner.
 * Each 'expect' statement acts as a checkpoint to ensure the API behaves as expected.
 */

test.describe('ReqRes API Automation Suite', () => {
  const baseUrl = 'https://reqres.in/api';

  // 1. GET - Fetching a list of users
  test('GET Request - Retrieve User List', async ({ request }) => {
    const response = await request.get(`${baseUrl}/users?page=2`);
    
    // Check if the status is 200 (OK)
    expect(response.status()).toBe(200);
    
    const body = await response.json();
    // Verify we actually got data back
    expect(body.data.length).toBeGreaterThan(0);
    console.log('GET Success: Retrieved', body.data.length, 'users.');
  });

  // 2. POST - Creating a new user
  test('POST Request - Create New User', async ({ request }) => {
    const response = await request.post(`${baseUrl}/users`, {
      data: {
        "name": "QA Engineer",
        "job": "Automation Specialist"
      }
    });

    // 201 means "Created"
    expect(response.status()).toBe(201);
    
    const body = await response.json();
    expect(body.name).toBe('QA Engineer');
    console.log('POST Success: User created with ID:', body.id);
  });

  // 3. PUT - Updating a user (Full Update)
  test('PUT Request - Update User Details', async ({ request }) => {
    const response = await request.put(`${baseUrl}/users/2`, {
      data: {
        "name": "QA Engineer",
        "job": "Senior Manager"
      }
    });

    expect(response.status()).toBe(200);
    
    const body = await response.json();
    expect(body.job).toBe('Senior Manager');
    console.log('PUT Success: User updated at:', body.updatedAt);
  });

  // 4. PATCH - Partially updating a user
  test('PATCH Request - Update User Job Only', async ({ request }) => {
    const response = await request.patch(`${baseUrl}/users/2`, {
      data: {
        "job": "Lead Consultant"
      }
    });

    expect(response.status()).toBe(200);
    
    const body = await response.json();
    expect(body.job).toBe('Lead Consultant');
    console.log('PATCH Success: Job title updated.');
  });

  // 5. DELETE - Removing a user
  test('DELETE Request - Remove User', async ({ request }) => {
    const response = await request.delete(`${baseUrl}/users/2`);

    // ReqRes returns 204 (No Content) for successful deletions
    expect(response.status()).toBe(204);
    console.log('DELETE Success: User removed (Status 204).');
  });
});