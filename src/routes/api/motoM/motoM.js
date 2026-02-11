import { Router } from 'express'
import susukiRoutes from './susuki.routes.js'
import kawasakiRoutes from './kawasaki.routes.js'
import yamahaRoutes from './yamaha.routes.js'

const router = Router()

router.get('/marcas', (req, res) => {
    res.send('marcas')
})

router.use('/marcas', susukiRoutes, kawasakiRoutes, yamahaRoutes)

export default router 