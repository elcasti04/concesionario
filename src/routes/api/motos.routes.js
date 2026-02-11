import { Router } from 'express'
import motoM from './motoM/motoM.js'

const router = Router()

router.use('/motos', motoM)

export default router 