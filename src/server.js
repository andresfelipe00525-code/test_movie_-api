const app = require('./app');
const { sequelize, connectDB } = require('./db');

const PORT = 3000;

async function startServer() {
	try {
		await connectDB();
		await sequelize.sync();
		app.listen(PORT, () => {
			console.log(`✅ Server running on http://localhost:${PORT}`);
		});
	} catch (error) {
		console.error('❌ Error starting server:', error);
	}
}

startServer();
