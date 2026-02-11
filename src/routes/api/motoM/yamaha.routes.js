import { Router } from 'express'
import { getAllYamaha } from '../../../controllers/yamaha.controller.js'

const router = Router()

router.get('/yamaha', getAllYamaha)

export default router 