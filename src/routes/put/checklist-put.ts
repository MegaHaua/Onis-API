import express, { type Request, type Response } from 'express'
import mongoose from 'mongoose'
import type { IResponse } from '@interface/response.interface'
import Checklist from '../../models/checklist'

const router = express.Router()

// eslint-disable-next-line @typescript-eslint/no-floating-promises
mongoose.connect('mongodb://localhost:27017')

router.put('/', async (req: Request, res: Response) => {
  try {
    const { ID } = req.query

    if (ID) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      const checklist = await Checklist.findByIdAndUpdate(ID, req.body, { new: true })
      if (!checklist) {
        const responseData: IResponse<any> = {
          success: true,
          data: {
            message: 'Checklist not found',
            timestamp: new Date().toISOString()
          }
        }

        res.status(200).json(responseData)
      }
      if (checklist) {
        checklist.updatedAt = new Date().toISOString().substring(0, 10)
        const responseData: IResponse<any> = {
          success: true,
          data: {
            message: checklist,
            timestamp: new Date().toISOString()
          }
        }
        return res.status(200).json(responseData)
      }
    }
    const responseData: IResponse<any> = {
      success: false,
      data: {
        message: 'Missing param: ID',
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

    return res.status(500).json(responseData)
  }
})

export default router
