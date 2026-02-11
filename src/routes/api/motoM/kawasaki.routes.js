import { Router } from 'express'
import { getAllKawasaki } from '../../../controllers/kawasaki.controller.js'

const router = Router()

router.get('/kawasaki', getAllKawasaki)

export default router 