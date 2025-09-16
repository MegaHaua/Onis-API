import express, { type Request, type Response } from 'express'
import Checklist from '../../models/checklist'
import { asyncRouteHandler } from '../../utils/routeHandler'
import { ABAC, can } from '@sbl/authorization'
import { PolicyRepository } from '../../services/authorizationPolicy'
import mongoose from 'mongoose'

const router = express.Router()

router.get(
  '/',
  [
    can({
      ABACInstance: new ABAC({
        policyRepository: new PolicyRepository(mongoose.connection.collection('checklists'))
      }),
      policiesNames: ['checklist-get-policy']
    })
  ],
  asyncRouteHandler(async (req: Request, res: Response) => {
    const page = parseInt(req.query.PAGE as string) || 1
    const limit = Math.min(parseInt(req.query.LIMIT as string) || 10, 100)
    const offset = (page - 1) * limit

    const [checklists, total] = await Checklist.find({})
      .skip(offset)
      .limit(limit)
      .select(['id', 'name', 'code', 'description', 'evaluatedDate', 'programmingId', 'status', 'items', 'enabled', 'createdAt', 'createdBy', 'updatedAt', 'updatedBy'])
      .then(async checklists => [checklists, await Checklist.countDocuments()]) as [typeof checklists, number]

    const lastPage = Math.ceil(total / limit)

    // Return structure that will work with createSuccessResponse
    return {
      checklists,
      meta: {
        total,
        page,
        limit,
        lastPage,
        hasNextPage: page < lastPage,
        hasPreviousPage: page > 1
      }
    }
  }))

export default router
