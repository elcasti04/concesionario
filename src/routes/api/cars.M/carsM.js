import { Router } from 'express'
import lamboRoutes from './lambo.routes.js'
import mazdaRoutes from './mazda.routes.js'
import chevroletRoutes from './chevrolet.routes.js'
import mercedesRoutes from './mercedes.routes.js'
import ferrariRoutes from './ferrari.routes.js'

const router = Router()

router.get('/marcas', (req, res) => {
    res.send('todas las marcas')
})

router.use('/marcas', lamboRoutes, mazdaRoutes, chevroletRoutes, mercedesRoutes, ferrariRoutes)

export default router 