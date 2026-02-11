import { Router } from 'express'
import { getAllSusuki } from '../../../controllers/susuki.controller.js'

const router = Router()

router.get('/susuki', getAllSusuki)

export default router 