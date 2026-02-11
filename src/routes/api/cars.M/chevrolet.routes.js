import { Router } from 'express'
import { getAllChevrolet } from '../../../controllers/chevrolet.controller.js'

const router = Router()

router.get('/chevrolet', getAllChevrolet)

export default router 