import { Vehiculos } from "../models/vehiculos.model.js"

export const getAllMercedes = async (req, res) => {
    const mercedes = await Vehiculos.findAll({ where: { marca: 'mercedes' } })
    res.send(mercedes)
}