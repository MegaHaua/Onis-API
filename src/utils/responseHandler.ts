import { type IResponse } from '@interface/response.interface'

export const createSuccessResponse = <T>(data: T, timestamp = new Date().toISOString()): IResponse<T> => ({
  success: true,
  data,
  timestamp
})

export const createErrorResponse = (message: string, statusCode = 500): IResponse<any> => ({
  success: false,
  data: `route error: ${message}`,
  timestamp: new Date().toISOString()
})

export const createError = (message: string, statusCode: number): never => {
  const error = new Error(message) as any
  error.statusCode = statusCode
  throw error
}
