import express, { type Request, type Response } from 'express'
import mongoose from 'mongoose'
import type { IResponse } from '@interface/response.interface'
import Checklist from '../../models/checklist'

const router = express.Router()

// eslint-disable-next-line @typescript-eslint/no-floating-promises
mongoose.connect('mongodb://localhost:27017')

router.get('/', async (req: Request, res: Response) => {
  try {
    const { ID } = req.query

    if (ID) {
      const _id = ID
      const checklist = await Checklist.find({ _id })
      if (checklist.length === 0) {
        const responseData: IResponse<any> = {
          success: true,
          data: {
            message: 'Checklist not found',
            timestamp: new Date().toISOString()
          }
        }

        return res.status(200).json(responseData)
      }
      const responseData: IResponse<any> = {
        success: true,
        data: {
          message: checklist,
          timestamp: new Date().toISOString()
        }
      }

      return res.status(200).json(responseData)
    }

    const checklists = await Checklist.find()
    const responseData: IResponse<any> = {
      success: true,
      data: {
        message: checklists,
        timestamp: new Date().toISOString()
      }
    }

    res.status(200).json(responseData)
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
