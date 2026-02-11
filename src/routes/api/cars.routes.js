import { Router } from 'express'
import carsM from './cars.M/carsM.js'


const router = Router()


router.use('/cars', carsM)



export default router 