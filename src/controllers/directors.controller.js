const { Director } = require('../models');

exports.getAllDirectors = async (req, res) => {
	try {
		const directors = await Director.findAll();
		res.json(directors);
	} catch (error) {
		res.status(500).json({ error: 'Error getting directors' });
	}
};

exports.getDirectorById = async (req, res) => {
	try {
		const director = await Director.findByPk(req.params.id);
		if (!director) return res.status(404).json({ error: 'Director not found' });
		res.json(director);
	} catch (error) {
		res.status(500).json({ error: 'Error getting director' });
	}
};

exports.createDirector = async (req, res) => {
	try {
		const director = await Director.create(req.body);
		res.status(201).json(director);
	} catch (error) {
		res.status(400).json({ error: 'Error creating director' });
	}
};

exports.updateDirector = async (req, res) => {
	try {
		const [updated] = await Director.update(req.body, {
			where: { id: req.params.id },
		});

		if (!updated) return res.status(404).json({ error: 'Director not found' });

		const director = await Director.findByPk(req.params.id);
		res.json(director);
	} catch (error) {
		res.status(400).json({ error: 'Error updating director' });
	}
};

exports.deleteDirector = async (req, res) => {
	try {
		const deleted = await Director.destroy({
			where: { id: req.params.id },
		});

		if (!deleted) return res.status(404).json({ error: 'Director not found' });

		res.json({ message: 'Director deleted successfully' });
	} catch (error) {
		res.status(500).json({ error: 'Error deleting director' });
	}
};
