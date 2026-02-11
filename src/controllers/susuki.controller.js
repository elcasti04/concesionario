import { Vehiculos } from "../models/vehiculos.model.js"

export const getAllSusuki = async (req, res) => {
    const susuki = await Vehiculos.findAll({ where: { marca: 'susuki' } })
    res.send(susuki)
}