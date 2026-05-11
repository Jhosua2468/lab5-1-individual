const request = require('supertest');
const app = require('./app');

describe('CRUD Tasks API', () => {
  test('GET /tasks debería traer todas las tareas', async () => {
    const res = await request(app).get('/tasks');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('POST /tasks debería crear una tarea', async () => {
    const res = await request(app).post('/tasks').send({ title: 'Nueva Tarea' });
    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe('Nueva Tarea');
  });
});
