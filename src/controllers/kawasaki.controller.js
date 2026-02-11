import { Vehiculos } from "../models/vehiculos.model.js"

export const getAllKawasaki = async (req, res) => {
    const kawasaki = await Vehiculos.findAll({ where: { marca: 'kawasaki' } })
    res.send(kawasaki)
}