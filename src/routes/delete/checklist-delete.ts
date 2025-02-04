import express from 'express'
import type { Request, Response } from 'express'
import Checklist from '../../models/checklist'
import { asyncRouteHandler } from '../../utils/routeHandler'
import { createError } from '../../utils/responseHandler'

const router = express.Router()

router.delete('/', asyncRouteHandler(async (req: Request, res: Response) => {
  const { ID } = req.query

  if (!ID) {
    return createError('Missing param: ID', 400)
  }

  const checklist = await Checklist.findByIdAndDelete(ID)
  if (!checklist) {
    return createError('Checklist not found', 404)
  }

  return 'Checklist Deleted'
}))

export default router
