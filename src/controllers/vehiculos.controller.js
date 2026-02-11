import { Vehiculos } from '../models/vehiculos.model.js';

export const getAllVehiculos = async (req, res) => {
	const vehiculos = await Vehiculos.findAll();
	res.send(vehiculos);
};

export const createVehiculo = async (req, res) => {
	try {
		const { tipo, marca, modelo, year, imagen, precio } = req.body;
		const vehiculo = await Vehiculos.create({
			tipo,
			marca,
			modelo,
			year,
			imagen,
			precio,
		});
		res.status(201).json(vehiculo);
	} catch (error) {
		res.status(500).json({ error: 'Error al crear el vehiculo' });
	}
};
