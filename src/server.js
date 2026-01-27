require('dotenv').config();
const app = require('./app');
const { connectDB, sequelize } = require('./db'); // Importamos sequelize también
require('./models'); // 👈 ¡MUY IMPORTANTE! Carga las relaciones de tus modelos

const PORT = process.env.PORT || 3000;

const start = async () => {
	try {
		await connectDB();

		// 👇 Esta línea crea las tablas en la base de datos de Render si no existen
		await sequelize.sync();
		console.log('✅ Database synced and tables created');

		app.listen(PORT, () => {
			console.log(`🚀 Server running on port ${PORT}`);
		});
	} catch (error) {
		console.error('❌ Error starting server:', error);
	}
};

start();
