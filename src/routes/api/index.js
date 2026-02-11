import { Router } from 'express'
import carsRoutes from './cars.routes.js'
import motoRoutes from './motos.routes.js'
import { createVehiculo, getAllVehiculos } from '../../controllers/vehiculos.controller.js'

const router = Router()

router.get('/vehiculos', getAllVehiculos)
router.post('/vehiculos', createVehiculo)
router.use('/vehiculos', carsRoutes, motoRoutes)

export default router  