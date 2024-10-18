import express, { type Request, type Response } from 'express'
import { type IResponse } from '@interface/response.interface'

const router = express.Router()

router.get('/', (req: Request, res: Response) => {
  const responseData: IResponse<any> = {
    success: true,
    data: {
      message: 'Healthy',
      timestamp: new Date().toISOString()
    }
  }

  res.status(200).json(responseData)
})

export default router
