import client from 'prom-client'
import { type Request, type Response } from 'express'

const register = new client.Registry()

client.collectDefaultMetrics({ register })

const httpRequestDurationSeconds = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'code'],
  buckets: [0.1, 0.2, 0.5, 1, 1.5, 2, 5]
})

const numOfRequests = new client.Counter({
  name: 'num_of_requests',
  help: 'Number of requests made',
  labelNames: ['method', 'route']
})

const errorsCounter = new client.Counter({
  name: 'errors',
  help: 'Number of errors encountered',
  labelNames: ['method', 'route', 'code']
})

register.registerMetric(httpRequestDurationSeconds)
register.registerMetric(numOfRequests)
register.registerMetric(errorsCounter)

const metricsMiddleware = (req: Request, res: Response, next: Function) => {
  const end = httpRequestDurationSeconds.startTimer()

  numOfRequests.inc({ method: req.method, route: req.route ? req.route.path : req.path })

  res.on('finish', () => {
    end({ method: req.method, route: req.route ? req.route.path : req.path, code: res.statusCode })

    if (res.statusCode >= 400) {
      errorsCounter.inc({ method: req.method, route: req.route ? req.route.path : req.path, code: res.statusCode })
    }
  })

  next()
}

const metricsEndpoint = async (req: Request, res: Response) => {
  res.set('Content-Type', register.contentType)
  res.end(await register.metrics())
}

export { metricsMiddleware, metricsEndpoint }
