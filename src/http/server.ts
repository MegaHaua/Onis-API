import express from 'express'
import { router } from '../routes'
import connectToDatabase from '../services/mongoConnect'
import mongoose from 'mongoose'

const app = express()

app.use(router)

const startApp = async () => {
  // Try to connect to database but continue even if it fails
  const isDbConnected = await connectToDatabase()
  if (!isDbConnected) {
    console.warn('Starting server without database connection. Some features may be unavailable.')
  }

  const port = process.env.PORT || 3000
  const server = app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
  })

  // Handle server shutdown gracefully
  const gracefulShutdown = async () => {
    console.log('Received shutdown signal. Closing server and database connections...')

    await new Promise<void>((resolve) => {
      server.close(() => { resolve() })
    })

    if (isDbConnected) {
      await mongoose.disconnect()
    }

    process.exit(0)
  }

  // Handle shutdown signals
  process.on('SIGTERM', gracefulShutdown)
  process.on('SIGINT', gracefulShutdown)

  return server
}

if (process.env.NODE_ENV !== 'test') {
  startApp().catch((error) => {
    console.error('Failed to start server:', error)
    process.exit(1)
  })
}

export default startApp
