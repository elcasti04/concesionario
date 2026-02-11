import { Router } from 'express'
import { getAllLambo } from '../../../controllers/lambo.controller.js'

const router = Router()

router.get('/lambo', getAllLambo)

export default router 