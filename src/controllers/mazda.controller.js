import { Vehiculos } from "../models/vehiculos.model.js"

export const getAllMazda = async (req, res) => {
    const mazda = await Vehiculos.findAll({ where: { marca: 'Mazda' } })
    res.send(mazda)
}