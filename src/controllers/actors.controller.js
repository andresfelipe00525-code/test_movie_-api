const { Actor } = require('../models');

exports.getAllActors = async (req, res) => {
	try {
		const actors = await Actor.findAll();
		res.json(actors);
	} catch (error) {
		res.status(500).json({ error: 'Error getting actors' });
	}
};

exports.getActorById = async (req, res) => {
	try {
		const actor = await Actor.findByPk(req.params.id);
		if (!actor) return res.status(404).json({ error: 'Actor not found' });
		res.json(actor);
	} catch (error) {
		res.status(500).json({ error: 'Error getting actor' });
	}
};

exports.createActor = async (req, res) => {
	try {
		const actor = await Actor.create(req.body);
		res.status(201).json(actor);
	} catch (error) {
		res.status(400).json({ error: 'Error creating actor' });
	}
};

exports.updateActor = async (req, res) => {
	try {
		const [updated] = await Actor.update(req.body, {
			where: { id: req.params.id },
		});

		if (!updated) return res.status(404).json({ error: 'Actor not found' });

		const actor = await Actor.findByPk(req.params.id);
		res.json(actor);
	} catch (error) {
		res.status(400).json({ error: 'Error updating actor' });
	}
};

exports.deleteActor = async (req, res) => {
	try {
		const deleted = await Actor.destroy({
			where: { id: req.params.id },
		});

		if (!deleted) return res.status(404).json({ error: 'Actor not found' });

		res.json({ message: 'Actor deleted successfully' });
	} catch (error) {
		res.status(500).json({ error: 'Error deleting actor' });
	}
};
