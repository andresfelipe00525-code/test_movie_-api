module.exports = (sequelize, DataTypes) => {
	return sequelize.define('Director', {
		name: {
			type: DataTypes.STRING,
			allowNull: false,
		},
	});
};
