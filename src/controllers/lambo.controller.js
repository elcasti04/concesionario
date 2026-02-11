import { Vehiculos } from "../models/vehiculos.model.js"

export const getAllLambo = async (req, res) => {
    const lambo = await Vehiculos.findAll({ where: { marca: "lambo" } })
    res.send(lambo)
}