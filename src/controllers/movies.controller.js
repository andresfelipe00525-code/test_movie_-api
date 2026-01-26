const { Movie, Actor, Director, Genre } = require('../models');

exports.getAllMovies = async (req, res) => {
	try {
		const movies = await Movie.findAll({
			include: [Actor, Director, Genre],
		});
		res.json(movies);
	} catch (error) {
		res.status(500).json({ error: 'Error getting movies' });
	}
};

exports.getMovieById = async (req, res) => {
	try {
		const movie = await Movie.findByPk(req.params.id, {
			include: [Actor, Director, Genre],
		});

		if (!movie) return res.status(404).json({ error: 'Movie not found' });

		res.json(movie);
	} catch (error) {
		res.status(500).json({ error: 'Error getting movie' });
	}
};

exports.createMovie = async (req, res) => {
	try {
		const movie = await Movie.create(req.body);
		res.status(201).json(movie);
	} catch (error) {
		res.status(400).json({ error: 'Error creating movie' });
	}
};

exports.updateMovie = async (req, res) => {
	try {
		const [updated] = await Movie.update(req.body, {
			where: { id: req.params.id },
		});

		if (!updated) return res.status(404).json({ error: 'Movie not found' });

		const movie = await Movie.findByPk(req.params.id);
		res.json(movie);
	} catch (error) {
		res.status(400).json({ error: 'Error updating movie' });
	}
};

exports.deleteMovie = async (req, res) => {
	try {
		const deleted = await Movie.destroy({
			where: { id: req.params.id },
		});

		if (!deleted) return res.status(404).json({ error: 'Movie not found' });

		res.json({ message: 'Movie deleted successfully' });
	} catch (error) {
		res.status(500).json({ error: 'Error deleting movie' });
	}
};

/// -------- RELACIONES --------

exports.updateMovieGenres = async (req, res) => {
	try {
		const movie = await Movie.findByPk(req.params.id);
		if (!movie) return res.status(404).json({ error: 'Movie not found' });

		await movie.setGenres(req.body);
		const genres = await movie.getGenres();

		res.json(genres);
	} catch (error) {
		res.status(500).json({ error: 'Error updating genres' });
	}
};

exports.updateMovieActors = async (req, res) => {
	try {
		const movie = await Movie.findByPk(req.params.id);
		if (!movie) return res.status(404).json({ error: 'Movie not found' });

		await movie.setActors(req.body);
		const actors = await movie.getActors();

		res.json(actors);
	} catch (error) {
		res.status(500).json({ error: 'Error updating actors' });
	}
};

exports.updateMovieDirectors = async (req, res) => {
	try {
		const movie = await Movie.findByPk(req.params.id);
		if (!movie) return res.status(404).json({ error: 'Movie not found' });

		await movie.setDirectors(req.body);
		const directors = await movie.getDirectors();

		res.json(directors);
	} catch (error) {
		res.status(500).json({ error: 'Error updating directors' });
	}
};
