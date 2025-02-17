export interface IResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  timestamp: string
}
