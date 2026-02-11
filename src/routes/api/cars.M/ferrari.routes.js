import { Router } from 'express'
import { getAllFerrari } from '../../../controllers/ferrari.controller.js'

const router = Router()

router.get('/ferrari', getAllFerrari)

export default router 