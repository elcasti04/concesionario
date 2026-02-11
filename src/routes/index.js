import { Router } from 'express';
import  apiRoutes  from './api/index.js';

const router = Router();

router.get('/', (req, res) => {
	res.send('inicio');
});
router.use(apiRoutes);

export default router;
