import { Router } from 'express'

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
