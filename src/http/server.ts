import express from 'express'
import { router } from '../routes'

const app = express()
const PORT = process.env.PORT || 3000

app.use(router)

const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})

export default server
