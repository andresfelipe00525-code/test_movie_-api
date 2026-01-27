module.exports = (sequelize, DataTypes) => {
	const Actor = sequelize.define('Actor', {
		firstName: {
			type: DataTypes.STRING,
			allowNull: false,
		},
		lastName: {
			type: DataTypes.STRING,
			allowNull: false,
		},
	});
	return Actor;
};
