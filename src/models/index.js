const { sequelize } = require('../db');
const { DataTypes } = require('sequelize');

const MovieModel = require('../movie');
const ActorModel = require('../actor');
const DirectorModel = require('../director');
const GenreModel = require('../genre');

const Movie = MovieModel(sequelize, DataTypes);
const Actor = ActorModel(sequelize, DataTypes);
const Director = DirectorModel(sequelize, DataTypes);
const Genre = GenreModel(sequelize, DataTypes);

// Relaciones
Movie.belongsToMany(Actor, { through: 'MovieActors' });
Actor.belongsToMany(Movie, { through: 'MovieActors' });

Movie.belongsToMany(Director, { through: 'MovieDirectors' });
Director.belongsToMany(Movie, { through: 'MovieDirectors' });

Movie.belongsToMany(Genre, { through: 'MovieGenres' });
Genre.belongsToMany(Movie, { through: 'MovieGenres' });

module.exports = {
	sequelize,
	Movie,
	Actor,
	Director,
	Genre,
};
