import request from 'supertest'
import app from '../src/http/server'
import mongoose from 'mongoose'
import Checklist from '../src/models/checklist'

describe('Checklist Tests', () => {
  let server: any

  beforeAll(() => {
    server = app
    mongoose.connect('mongodb://localhost:27017')
  })

  afterAll(async () => {
    await server.close()
    mongoose.disconnect()
  })

  beforeEach(async () => {
    await Checklist.findOneAndDelete({ code: 'test' })
  })

  it('should return 200 and the correct response structure when calling /health', async () => {
    const response = await request(server).get('/api/health')
    expect(response.status).toBe(200)
    expect(response.body).toHaveProperty('success', true)
    expect(response.body).toHaveProperty('data')
    expect(response.body.data).toHaveProperty('message', 'Healthy')
    expect(response.body.data).toHaveProperty('timestamp')
  })

  it('should return 200 and the correct response structure when calling /metrics', async () => {
    const response = await request(server).get('/metrics')

    expect(response.status).toBe(200)
  })

  it('should return 200 when calling /hello', async () => {
    const response = await request(server).get('/api/hello')
    expect(response.status).toBe(200)
    expect(response.body).toHaveProperty('success', true)
    expect(response.body).toHaveProperty('data')
    expect(response.body.data).toHaveProperty('message', 'Hello')
    expect(response.body.data).toHaveProperty('timestamp')
  })

  it('should return 200 when calling /checklist with POST', async () => {
    const payload = { code: 'test' }
    const response = await request(server).post('/api/checklist').send(payload)
    expect(response.status).toBe(200)
    expect(response.body).toHaveProperty('success', true)
    expect(response.body).toHaveProperty('data')
    expect(response.body.data.message).toHaveProperty('code')
    expect(response.body.data).toHaveProperty('timestamp')
  })

  it('should return 400 when calling /checklist with POST with a checklist already registered', async () => {
    const payload = { code: 'test' }
    await request(server).post('/api/checklist').send(payload)
    const response = await request(server).post('/api/checklist').send(payload)
    expect(response.status).toBe(400)
    expect(response.body).toHaveProperty('success', false)
    expect(response.body).toHaveProperty('data')
    expect(response.body.data).toHaveProperty('timestamp')
  })

  it('should return 200 when calling /checklist with GET', async () => {
    const response = await request(server).get('/api/checklist')
    expect(response.status).toBe(200)
    expect(response.body).toHaveProperty('success', true)
    expect(response.body).toHaveProperty('data')
    expect(response.body.data).toHaveProperty('timestamp')
  })
  
  it('should return 400 when calling /checklist with PUT without ID', async () => {
    const response = await request(server).put('/api/checklist')
    expect(response.status).toBe(400)
    expect(response.body).toHaveProperty('success', false)
    expect(response.body).toHaveProperty('data')
    expect(response.body.data).toHaveProperty('timestamp')
  })

  it('should return 400 when calling /checklist with DELETE without ID', async () => {
    const response = await request(server).delete('/api/checklist')
    expect(response.status).toBe(400)
    expect(response.body).toHaveProperty('success', false)
    expect(response.body).toHaveProperty('data')
    expect(response.body.data).toHaveProperty('timestamp')
  })

  it('should return 404 when calling an unknown route', async () => {
    const response = await request(server).get('/unknown-route')
    expect(response.status).toBe(404)
  })
})
