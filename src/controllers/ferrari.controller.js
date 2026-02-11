import { Vehiculos } from "../models/vehiculos.model.js"

export const getAllFerrari = async (req, res) => {
    const ferrari = await Vehiculos.findAll({ where: { marca: 'ferrari' } })
    res.send(ferrari)
}