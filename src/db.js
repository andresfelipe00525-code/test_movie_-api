const { Sequelize } = require('sequelize');
require('dotenv').config();

console.log('PASSWORD:', process.env.DB_PASSWORD);

const sequelize = new Sequelize(
	process.env.DB_NAME,
	process.env.DB_USER,
	process.env.DB_PASSWORD,
	{
		host: process.env.DB_HOST,
		port: process.env.DB_PORT || 5432,
		dialect: 'postgres',
		logging: false,
	},
);

const connectDB = async () => {
	try {
		await sequelize.authenticate();
		console.log('✅ Database connected');
	} catch (error) {
		console.error('❌ Database connection error:', error);
	}
};

module.exports = { sequelize, connectDB };
