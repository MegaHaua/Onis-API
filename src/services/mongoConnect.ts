import mongoose from 'mongoose'
import * as dotenv from 'dotenv'

dotenv.config()

interface RetryConfig {
  maxAttempts: number
  initialDelay: number
  maxDelay: number
}

const DEFAULT_RETRY_CONFIG: RetryConfig = {
  maxAttempts: 3,
  initialDelay: 1000, // 1 second
  maxDelay: 30000 // 30 seconds
}

const sleep = async (ms: number) => await new Promise(resolve => setTimeout(resolve, ms))

const calculateDelay = (attempt: number, config: RetryConfig): number => {
  // Exponential backoff with jitter
  const exponentialDelay = Math.min(
    config.maxDelay,
    config.initialDelay * Math.pow(2, attempt - 1)
  )
  // Add random jitter ±20%
  const jitter = exponentialDelay * 0.2 * (Math.random() * 2 - 1)
  return Math.floor(exponentialDelay + jitter)
}

const connectToDatabase = async (retryConfig: RetryConfig = DEFAULT_RETRY_CONFIG) => {
  let attempt = 1
  let isConnected = false

  while (!isConnected && attempt <= retryConfig.maxAttempts) {
    try {
      // Check if we're already connected
      if (mongoose.connection.readyState === 1) {
        console.log('Already connected to MongoDB')
        return true
      }

      // Use different connection string for tests
      const mongoUri = process.env.NODE_ENV === 'test'
        ? 'mongodb://localhost:27017/test_db'
        : process.env.MONGO_URI || 'mongodb://localhost:27017/development'

      await mongoose.connect(mongoUri)

      console.log(`Connected to MongoDB (${process.env.NODE_ENV || 'development'}) on attempt ${attempt}`)
      isConnected = true

      // Set up connection event handlers
      mongoose.connection.on('error', (error) => {
        console.error('MongoDB connection error:', error)
      })

      mongoose.connection.on('disconnected', () => {
        console.warn('MongoDB disconnected. Attempting to reconnect...')
        // Attempt to reconnect
        void connectToDatabase()
      })

      return true
    } catch (error) {
      console.error(`Failed to connect to MongoDB (Attempt ${attempt}/${retryConfig.maxAttempts}):`, error)

      if (attempt === retryConfig.maxAttempts) {
        console.error('Max connection attempts reached. Service will continue running without database connection.')
        return false
      }

      const delay = calculateDelay(attempt, retryConfig)
      console.log(`Retrying in ${delay}ms...`)
      await sleep(delay)
      attempt++
    }
  }

  return false
}

export default connectToDatabase
