const { sequelize } = require('../db');
const { DataTypes } = require('sequelize');

// 1. Importar los modelos (solo una vez)
const MovieModel = require('./movie');
const ActorModel = require('./actor');
const DirectorModel = require('./director');
const GenreModel = require('./genre');

// 2. Ejecutar los modelos para crear las tablas
const Movie = MovieModel(sequelize, DataTypes);
const Actor = ActorModel(sequelize, DataTypes);
const Director = DirectorModel(sequelize, DataTypes);
const Genre = GenreModel(sequelize, DataTypes);

// 3. Definir las Relaciones
Movie.belongsToMany(Actor, { through: 'MovieActors' });
Actor.belongsToMany(Movie, { through: 'MovieActors' });

Movie.belongsToMany(Director, { through: 'MovieDirectors' });
Director.belongsToMany(Movie, { through: 'MovieDirectors' });

Movie.belongsToMany(Genre, { through: 'MovieGenres' });
Genre.belongsToMany(Movie, { through: 'MovieGenres' });

// 4. Exportar
module.exports = {
	sequelize,
	Movie,
	Actor,
	Director,
	Genre,
};
