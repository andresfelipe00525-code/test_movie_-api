const request = require('supertest');
const app = require('../src/app.js');

describe('Directors API', () => {
	let directorId;

	test('GET /directors → 200', async () => {
		const res = await request(app).get('/directors');
		expect(res.statusCode).toBe(200);
	});

	test('POST /directors → 201', async () => {
		const res = await request(app).post('/directors').send({
			firstName: 'Director',
			lastName: 'Test',
		});

		expect(res.statusCode).toBe(201);
		directorId = res.body.id;
	});

	test('PUT /directors/:id → 200', async () => {
		const res = await request(app).put(`/directors/${directorId}`).send({
			firstName: 'Director Editado',
			lastName: 'Test',
		});

		expect(res.statusCode).toBe(200);
	});

	test('DELETE /directors/:id → 204', async () => {
		const res = await request(app).delete(`/directors/${directorId}`);
		expect([200, 204]).toContain(res.statusCode);
	});
});
