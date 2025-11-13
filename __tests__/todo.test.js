import request from 'supertest';
import app from '../app.js';

describe('Create Todo', () => {
  test('It should be 200 with response create todo success', async () => {
    const response = await request(app).post('/todos').send({ title: 'Working', status: 'pending' });
    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe('CREATE_TODO_SUCCESS');
    expect(response.body).toHaveProperty('data');
  });

  test('It should be 400 when title empty', async () => {
    const response = await request(app).post('/todos').send({ title: '', status: 'pending' });
    expect(response.statusCode).toBe(400);
    expect(response.body.success).toBe(false);
    // eslint-disable-next-line no-useless-escape
    expect(response.body.message).toBe('\"title\" is not allowed to be empty');
    expect(response.body).toHaveProperty('data');
  });

  test('It should be 400 when status empty or value is not valid', async () => {
    const response = await request(app).post('/todos').send({ title: 'Sleep', status: '' });
    expect(response.statusCode).toBe(400);
    expect(response.body.success).toBe(false);
    // eslint-disable-next-line no-useless-escape
    expect(response.body.message).toBe('\"status\" must be one of [pending, done]');
    expect(response.body).toHaveProperty('data');
  });
});

describe('Get All Todos', () => {
  test('It should be 200 with response all of todos or empty todo', async () => {
    const response = await request(app).get('/todos');
    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe('SUCCESS_SHOWING_ALL_TODOS');
    expect(response.body).toHaveProperty('data');
  });

  test('It should be 200 with response todo filtered by status: pending', async () => {
    const response = await request(app).get('/todos?status=pending');
    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe('SUCCESS_SHOWING_TODOS_FILTERED_PENDING');
    expect(response.body).toHaveProperty('data');
  });

  test('It should be 200 with response todo filtered by status: done', async () => {
    const response = await request(app).get('/todos?status=done');
    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe('SUCCESS_SHOWING_TODOS_FILTERED_DONE');
    expect(response.body).toHaveProperty('data');
  });

  test('It should be 400 when query status exist but value is not valid or empty', async () => {
    const response = await request(app).get('/todos?status=');
    expect(response.statusCode).toBe(400);
    expect(response.body.success).toBe(false);
    // eslint-disable-next-line no-useless-escape
    expect(response.body.message).toBe('"\status"\ must be one of [pending, done]');
    expect(response.body).toHaveProperty('data');
  });
});

describe('Update Todo', () => {
  test('It should be 200 with response update todo success', async () => {
    const response = await request(app).patch('/todos/1').send({ status: 'done' });
    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe('UPDATE_TODO_SUCCESS');
    expect(response.body).toHaveProperty('data');
  });

  test('It should be 400 when status empty or value is not valid', async () => {
    const response = await request(app).patch('/todos/1').send({ status: '' });
    expect(response.statusCode).toBe(400);
    expect(response.body.success).toBe(false);
    // eslint-disable-next-line no-useless-escape
    expect(response.body.message).toBe('\"status\" must be one of [pending, done]');
    expect(response.body).toHaveProperty('data');
  });

  test('It should be 404 when todo id not found', async () => {
    const response = await request(app).patch('/todos/99').send({ status: 'done' });
    expect(response.statusCode).toBe(404);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe('CANT_UPDATE_TODO_DATA_NOT_FOUND');
    expect(response.body).toHaveProperty('data');
  });

  test('It should be 400 when todo id not a number', async () => {
    const response = await request(app).patch('/todos/ABC').send({ status: 'done' });
    expect(response.statusCode).toBe(400);
    expect(response.body.success).toBe(false);
    // eslint-disable-next-line no-useless-escape
    expect(response.body.message).toBe('\"id\" must be a number');
    expect(response.body).toHaveProperty('data');
  });
});

describe('Delete Todo', () => {
  test('It should be 200 with response delete todo success', async () => {
    const response = await request(app).delete('/todos/1');
    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe('DELETE_TODO_SUCCESS');
    expect(response.body).toHaveProperty('data');
  });

  test('It should be 404 when todo id not found', async () => {
    const response = await request(app).delete('/todos/1');
    expect(response.statusCode).toBe(404);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe('CANT_DELETE_TODO_DATA_NOT_FOUND');
    expect(response.body).toHaveProperty('data');
  });

  test('It should be 400 when todo id not a number', async () => {
    const response = await request(app).delete('/todos/ABC');
    expect(response.statusCode).toBe(400);
    expect(response.body.success).toBe(false);
    // eslint-disable-next-line no-useless-escape
    expect(response.body.message).toBe('\"id\" must be a number');
    expect(response.body).toHaveProperty('data');
  });
});
