module.exports = (sequelize, DataTypes) => {
	const Movie = sequelize.define('Movie', {
		title: {
			type: DataTypes.STRING,
			allowNull: false,
		},
		year: {
			type: DataTypes.INTEGER,
			allowNull: true,
		},
	});
	return Movie;
};
