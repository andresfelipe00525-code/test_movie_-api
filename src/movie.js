module.exports = (sequelize, DataTypes) => {
	return sequelize.define(
		'Movie',
		{
			id: {
				type: DataTypes.INTEGER,
				primaryKey: true,
				autoIncrement: true,
			},
			title: {
				type: DataTypes.STRING,
				allowNull: false,
			},
			year: {
				type: DataTypes.INTEGER,
			},
			rating: {
				type: DataTypes.DECIMAL(3, 1),
			},
		},
		{
			tableName: 'movies',
			timestamps: false,
		},
	);
};
