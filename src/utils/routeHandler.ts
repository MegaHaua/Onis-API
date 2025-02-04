import { type Request, type Response } from 'express'
import mongoose from 'mongoose'
import { createSuccessResponse, createErrorResponse } from './responseHandler'

type RouteHandler = (req: Request, res: Response) => Promise<any>

export const asyncRouteHandler = (handler: RouteHandler) => {
  return async (req: Request, res: Response) => {
    try {
      // Check database connection before database operations
      if (mongoose.connection.readyState !== 1 && req.method !== 'GET') {
        return res.status(503).json(createErrorResponse(
          'Database is currently unavailable. Please try again later.',
          503
        ))
      }

      const result = await handler(req, res)
      res.status(200).json(createSuccessResponse(result))
    } catch (error: unknown) {
      const statusCode = error instanceof Error && 'statusCode' in error
        ? (error.statusCode as number)
        : 500
      const message = error instanceof Error
        ? error.message
        : 'Internal Server Error'
      res.status(statusCode).json(createErrorResponse(message, statusCode))
    }
  }
}
