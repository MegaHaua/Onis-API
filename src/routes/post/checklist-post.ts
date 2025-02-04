import express from 'express'
import type { Request, Response } from 'express'
import Checklist from '../../models/checklist'
import { asyncRouteHandler } from '../../utils/routeHandler'
import { createError } from '../../utils/responseHandler'

const router = express.Router()

router.post('/', asyncRouteHandler(async (req: Request, res: Response) => {
  const validationByCode = await Checklist.find({ code: req.body.code })

  if (validationByCode.length > 0) {
    return createError('Checklist already registered in databank', 400)
  }

  const checklist = new Checklist(req.body)
  checklist.createdAt = new Date().toISOString().substring(0, 10)
  await checklist.save()

  return checklist
}))

export default router
