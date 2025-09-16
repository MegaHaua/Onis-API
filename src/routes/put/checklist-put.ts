import express from 'express'
import type { Request, Response } from 'express'
import Checklist from '../../models/checklist'
import { asyncRouteHandler } from '../../utils/routeHandler'
import { createError } from '../../utils/responseHandler'
import { ABAC, can } from '@sbl/authorization'
import { PolicyRepository } from '../../services/authorizationPolicy'
import mongoose from 'mongoose'

const router = express.Router()

router.put(
  '/',
  [
    can({
      ABACInstance: new ABAC({
        policyRepository: new PolicyRepository(mongoose.connection.collection('checklists'))
      }),
      policiesNames: ['checklist-put-policy']
    })
  ],
  asyncRouteHandler(async (req: Request, res: Response) => {
    const { ID } = req.query

    if (!ID) {
      return createError('Missing param: ID', 400)
    }

    const checklist = await Checklist.findByIdAndUpdate(ID, { $set: req.body }, { new: true })
    if (!checklist) {
      return createError('Checklist not found', 404)
    }

    checklist.updatedAt = new Date().toISOString().substring(0, 10)
    return checklist
  }))

export default router
