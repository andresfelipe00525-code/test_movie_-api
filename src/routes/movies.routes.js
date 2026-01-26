const express = require('express');
const router = express.Router();

const controller = require('../controllers/movies.controller');

const { Movie, Actor, Director, Genre } = require('../models');

// CRUD
router.get('/', controller.getAllMovies);
router.get('/:id', controller.getMovieById);
router.post('/', controller.createMovie);
router.put('/:id', controller.updateMovie);
router.delete('/:id', controller.deleteMovie);

router.post('/:id/genres', async (req, res) => {
	const movie = await Movie.findByPk(req.params.id);
	const genres = await Genre.findAll({ where: { id: req.body } });
	await movie.setGenres(genres);
	res.json(genres);
});

router.post('/:id/actors', async (req, res) => {
	const movie = await Movie.findByPk(req.params.id);
	const actors = await Actor.findAll({ where: { id: req.body } });
	await movie.setActors(actors);
	res.json(actors);
});

router.post('/:id/directors', async (req, res) => {
	const movie = await Movie.findByPk(req.params.id);
	const directors = await Director.findAll({ where: { id: req.body } });
	await movie.setDirectors(directors);
	res.json(directors);
});

module.exports = router;
