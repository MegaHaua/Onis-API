import { type Request, type Response, Router } from 'express'
import { ABAC, can } from '@sbl/authorization'
import { PolicyRepository } from '../services/authorizationPolicy'
import mongoose from 'mongoose'
import { asyncRouteHandler } from '../utils/routeHandler'
import healthRoute from './health/healthRoute'
import helloRoute from './hello/helloRoute'
import notFoundRoute from './notFound/notFoundRoute'
import checklistPostRoute from './post/checklist-post'
import checklistGetRoute from './get/checklist-get'
import paginatedChecklistGetRoute from './get/paginated-checklist-get'
import checklistPutRoute from './put/checklist-put'
import checklistDeleteRoute from './delete/checklist-delete'
import { metricsMiddleware, metricsEndpoint } from './metrics/metrics'
import bodyParser from 'body-parser'

const router = Router()

router.get(
  '/api/notes',
  [
    can({
      ABACInstance: new ABAC({
        policyRepository: new PolicyRepository(mongoose.connection.collection('checklists'))
      }),
      policiesNames: ['can-read-notes']
    })
  ],
  asyncRouteHandler(async (request: Request, response: Response) => {
    // Your note handling logic here
    // For example:
    // return await ListNoteFactory.create().handle(request, response)

    // Placeholder response for now
    return { message: 'Notes endpoint working' }
  })
)

router.use(metricsMiddleware)
router.use(bodyParser.json())

router.get('/api/checklist/metrics', metricsEndpoint)

router.use('/api/checklist/health', healthRoute)
router.use('/api/checklist/hello', helloRoute)

router.use('/api/checklist', checklistPostRoute)
router.use('/api/checklist', checklistGetRoute)
router.use('/api/checklist:PAGE', paginatedChecklistGetRoute)
router.use('/api/checklist', checklistPutRoute)
router.use('/api/checklist', checklistDeleteRoute)

router.use(notFoundRoute)
export { router }
