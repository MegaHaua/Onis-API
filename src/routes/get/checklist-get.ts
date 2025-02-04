import express from 'express'
import type { Request, Response } from 'express'
import Checklist from '../../models/checklist'
import { asyncRouteHandler } from '../../utils/routeHandler'
import { createError } from '../../utils/responseHandler'

const router = express.Router()

router.get('/', asyncRouteHandler(async (req: Request, res: Response) => {
  const { ID } = req.query

  if (ID) {
    const _id = ID
    const checklist = await Checklist.find({ _id })
    if (checklist.length === 0) {
      return createError('Checklist not found', 404)
    }
    return checklist
  }

  const checklists = await Checklist.find()
  return checklists
}))

export default router
