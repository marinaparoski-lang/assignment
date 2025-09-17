//Marina Assignment II:

const { test, expect, request } = require('@playwright/test');

test.describe('CRUD operations for students', () => {
  let apiContext;
  let studentId;

  test.beforeAll(async ({ playwright }) => {
    apiContext = await request.newContext({
      baseURL: 'http://localhost:3000',
    });
  });

  test('Create student', async () => {
    const response = await apiContext.post('/students', {
      data: { ime: 'Marko', godine: 21, pol: 'man' },
    });
    expect(response.ok()).toBeTruthy();

    const body = await response.json();
    studentId = body.id;
    expect(body.ime).toBe('Marko');
  });

  test('Read student', async () => {
    const response = await apiContext.get(`/students/${studentId}`);
    expect(response.ok()).toBeTruthy();

    const student = await response.json();
    expect(student.ime).toBe('Marko');
  });

  test('Update student', async () => {
    const response = await apiContext.put(`/students/${studentId}`, {
      data: { ime: 'Marko Update', godine: 22, pol: 'man' },
    });
    expect(response.ok()).toBeTruthy();

    const updated = await response.json();
    expect(updated.ime).toBe('Marko Update');
  });

  test('Delete student', async () => {
    const response = await apiContext.delete(`/students/${studentId}`);
    expect(response.ok()).toBeTruthy();
  });

  test.afterAll(async () => {
    await apiContext.dispose();
  });
});