const request = require('supertest');
const app = require('../app');

describe('Movies API', () => {
	let movieId;
	let actorId;
	let directorId;
	let genreId;

	test('GET /movies → 200', async () => {
		const res = await request(app).get('/movies');
		expect(res.statusCode).toBe(200);
	});

	test('POST /movies → 201', async () => {
		const res = await request(app).post('/movies').send({
			title: 'Película Test',
			year: 2025,
			synopsis: 'Sinopsis test',
		});

		expect(res.statusCode).toBe(201);
		movieId = res.body.id;
	});

	test('POST /actors (para relación)', async () => {
		const res = await request(app)
			.post('/actors')
			.send({ firstName: 'Actor', lastName: 'Relación' });

		actorId = res.body.id;
	});

	test('POST /directors (para relación)', async () => {
		const res = await request(app)
			.post('/directors')
			.send({ firstName: 'Director', lastName: 'Relación' });

		directorId = res.body.id;
	});

	test('POST /genres (para relación)', async () => {
		const res = await request(app).post('/genres').send({ name: 'Drama' });

		genreId = res.body.id;
	});

	test('POST /movies/:id/actors → 200', async () => {
		const res = await request(app)
			.post(`/movies/${movieId}/actors`)
			.send([actorId]);

		expect(res.statusCode).toBe(200);
	});

	test('POST /movies/:id/directors → 200', async () => {
		const res = await request(app)
			.post(`/movies/${movieId}/directors`)
			.send([directorId]);

		expect(res.statusCode).toBe(200);
	});

	test('POST /movies/:id/genres → 200', async () => {
		const res = await request(app)
			.post(`/movies/${movieId}/genres`)
			.send([genreId]);

		expect(res.statusCode).toBe(200);
	});

	test('PUT /movies/:id → 200', async () => {
		const res = await request(app)
			.put(`/movies/${movieId}`)
			.send({ title: 'Película Editada' });

		expect(res.statusCode).toBe(200);
	});

	test('DELETE /movies/:id → 204', async () => {
		const res = await request(app).delete(`/movies/${movieId}`);
		expect([200, 204]).toContain(res.statusCode);
	});
});
