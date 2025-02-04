import express, { type Request, type Response } from 'express'
import { asyncRouteHandler } from '../../utils/routeHandler'

const router = express.Router()

router.get('/', asyncRouteHandler(async (req: Request, res: Response) => {
  return 'Healthy'
}))

export default router
