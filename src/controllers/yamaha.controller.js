import { Vehiculos } from "../models/vehiculos.model.js"

export const getAllYamaha = async (req, res) => {
    const yamaha = await Vehiculos.findAll({ where: { marca: 'yamaha' } })
    res.send(yamaha)
}