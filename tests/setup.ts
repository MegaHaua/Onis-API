import mongoose from 'mongoose'
import * as dotenv from 'dotenv'

// Load environment variables before any connections are made
dotenv.config()

beforeAll(async () => {
  try {
    // Clear any existing connections
    await mongoose.disconnect()
    
    // Connect with test configuration
    await mongoose.connect('mongodb://localhost:27017/test_db')
    console.log('Connected to test database')
  } catch (error) {
    console.error('Test database connection error:', error)
    throw error
  }
})

afterAll(async () => {
  await mongoose.disconnect()
}) 