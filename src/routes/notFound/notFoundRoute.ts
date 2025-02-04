import express, { type Request, type Response } from 'express'
import { asyncRouteHandler } from '../../utils/routeHandler'
import { createError } from '../../utils/responseHandler'

const router = express.Router()

router.use(asyncRouteHandler(async (req: Request, res: Response) => {
  return createError('Route not found', 404)
}))

export default router
