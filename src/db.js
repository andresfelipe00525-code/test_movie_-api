require('dotenv').config();
const { Sequelize } = require('sequelize');

console.log('DATABASE_URL =', process.env.DATABASE_URL); // 👈 temporal

const sequelize = new Sequelize(process.env.DATABASE_URL, {
	dialect: 'postgres',
	logging: false,
});

const connectDB = async () => {
	try {
		await sequelize.authenticate();
		console.log('✅ Database connected');
	} catch (error) {
		console.error('❌ Database connection error:', error);
		process.exit(1);
	}
};

module.exports = { sequelize, connectDB };
