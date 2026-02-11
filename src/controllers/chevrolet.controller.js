import { Vehiculos } from "../models/vehiculos.model.js"

export const getAllChevrolet = async (req, res) => {
    const chevrolet = await Vehiculos.findAll({ where: { marca: 'chevrolet' } })
    res.send(chevrolet)
}