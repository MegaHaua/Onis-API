import express from 'express'
import type { Request, Response } from 'express'
import Checklist from '../../models/checklist'
import { asyncRouteHandler } from '../../utils/routeHandler'
import { createError } from '../../utils/responseHandler'
import { ABAC, can } from '@sbl/authorization'
import { PolicyRepository } from '../../services/authorizationPolicy'
import mongoose from 'mongoose'

const router = express.Router()

router.delete(
  '/',
  [
    can({
      ABACInstance: new ABAC({
        policyRepository: new PolicyRepository(mongoose.connection.collection('checklists'))
      }),
      policiesNames: ['checklist-delete-policy']
    })
  ],
  asyncRouteHandler(async (req: Request, res: Response) => {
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
