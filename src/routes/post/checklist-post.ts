import express from 'express'
import type { Request, Response } from 'express'
import Checklist from '../../models/checklist'
import { asyncRouteHandler } from '../../utils/routeHandler'
import { createError } from '../../utils/responseHandler'
import { ABAC, can } from '@sbl/authorization'
import { PolicyRepository } from '../../services/authorizationPolicy'
import mongoose from 'mongoose'

const router = express.Router()

router.post(
  '/',
  [
    can({
      ABACInstance: new ABAC({
        policyRepository: new PolicyRepository(mongoose.connection.collection('checklists'))
      }),
      policiesNames: ['checklist-post-policy']
    })
  ],
  asyncRouteHandler(async (req: Request, res: Response) => {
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
