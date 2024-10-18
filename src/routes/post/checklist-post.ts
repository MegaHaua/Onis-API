import express, { type Request, type Response } from 'express'
import mongoose from 'mongoose'
import type { IResponse } from '@interface/response.interface'
import Checklist from '../../models/checklist'

const router = express.Router()

// eslint-disable-next-line @typescript-eslint/no-floating-promises
mongoose.connect('mongodb://localhost:27017')

router.post('/', async (req: Request, res: Response) => {
  try {
    const validationByCode = Checklist.find({ code: req.body.code })
    if ((await validationByCode).length === 0) {
      const checklist = new Checklist(req.body)
      checklist.createdAt = new Date().toISOString().substring(0, 10)
      await checklist.save()
      const responseData: IResponse<any> = {
        success: true,
        data: {
          message: checklist,
          timestamp: new Date().toISOString()
        }
      }

      return res.status(200).json(responseData)
    }

    const responseData: IResponse<any> = {
      success: false,
      data: {
        message: 'Checklist already registered in databank',
        timestamp: new Date().toISOString()
      }
    }

    return res.status(400).json(responseData)
  } catch (err) {
    const responseData: IResponse<any> = {
      success: false,
      data: {
        message: 'route error',
        timestamp: new Date().toISOString()
      }
    }

    res.status(500).json(responseData)
  }
})

export default router
