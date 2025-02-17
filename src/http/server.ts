import express from 'express'
import cors from 'cors'
import { router } from '../routes'
import connectToDatabase from '../services/mongoConnect'
import mongoose from 'mongoose'
import * as dotenv from 'dotenv'

dotenv.config()

const app = express()

app.use(cors({
  origin: process.env.CORS_ORIGIN || '*', // Permite chamadas de qualquer domínio
  methods: process.env.CORS_METHODS || ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'], // Métodos HTTP permitidos
  allowedHeaders: process.env.CORS_ALLOWED_HEADERS || ['Content-Type', 'Authorization'] // Headers permitidos
}))

// Middleware para aceitar JSON no corpo das requisições
app.use(express.json())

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
