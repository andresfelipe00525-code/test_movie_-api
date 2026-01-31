const request = require('supertest');
const app = require('../src/app.js');

describe('Actors API', () => {
	test('GET /actors should return 200', async () => {
		const res = await request(app).get('/actors');
		expect(res.statusCode).toBe(200);
		expect(Array.isArray(res.body)).toBe(true);
	});

	test('POST /actors should create an actor', async () => {
		const res = await request(app).post('/actors').send({
			firstName: 'Actor',
			lastName: 'Test',
		});

		expect(res.statusCode).toBe(201);
		expect(res.body.id).toBeDefined();
	});
});
