import express, { type Request, type Response } from 'express'
import { type IResponse } from '@interface/response.interface'

const router = express.Router()

router.use((req: Request, res: Response) => {
  const responseData: IResponse<never> = {
    success: false,
    error: 'Route not found'
  }
  res.status(404).json(responseData)
})

export default router
