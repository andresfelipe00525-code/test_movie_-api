const request = require('supertest');
const app = require('../src/app.js');

describe('Genres API', () => {
	let genreId;

	test('GET /genres → 200', async () => {
		const res = await request(app).get('/genres');
		expect(res.statusCode).toBe(200);
		expect(Array.isArray(res.body)).toBe(true);
	});

	test('POST /genres → 201', async () => {
		const res = await request(app)
			.post('/genres')
			.send({ name: 'Acción Test' });

		expect(res.statusCode).toBe(201);
		genreId = res.body.id;
	});

	test('PUT /genres/:id → 200', async () => {
		const res = await request(app)
			.put(`/genres/${genreId}`)
			.send({ name: 'Acción Editada' });

		expect(res.statusCode).toBe(200);
	});

	test('DELETE /genres/:id → 204', async () => {
		const res = await request(app).delete(`/genres/${genreId}`);
		expect([200, 204]).toContain(res.statusCode);
	});
});
