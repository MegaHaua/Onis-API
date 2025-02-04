import { type IResponse } from '@interface/response.interface'

export const createSuccessResponse = <T>(message: T, timestamp = new Date().toISOString()): IResponse<{ message: T, timestamp: string }> => ({
  success: true,
  data: {
    message,
    timestamp
  }
})

export const createErrorResponse = (message: string, statusCode = 500): IResponse<any> => ({
  success: false,
  data: {
    message: `route error: ${message}`,
    timestamp: new Date().toISOString()
  }
})

export const createError = (message: string, statusCode: number): never => {
  const error = new Error(message) as any
  error.statusCode = statusCode
  throw error
}
