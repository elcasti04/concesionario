import app from './app.js';
import sequelize from './db/conect.js';

const PORT = process.env.PORT;

const StartServer = async () => {
	try {
		console.log('conectando a la base datos...');
		await sequelize.authenticate();
		await sequelize.sync({ force: false });
		await sequelize.sync({ alter: true})
		console.log('base datos conectada');

		app.listen(PORT, () => {
			console.log(`servidor en http://localhost:${PORT}`);
		});
	} catch (error) {
      console.log('algo fallo', error)
   }
};

StartServer()