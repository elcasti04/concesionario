import { Router } from 'express'
import { getAllMercedes } from '../../../controllers/mercedes.controller.js'

const router = Router()

router.get('/mercedes', getAllMercedes)

export default router 