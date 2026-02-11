import { Router } from 'express'
import { getAllMazda } from '../../../controllers/mazda.controller.js'


const router = Router()

router.get('/Mazda', getAllMazda)

export default router 