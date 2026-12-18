import express from 'express'
import api from './src/api.js'

const app = express()
const port = process.env.PORT ?? 3000

// Read a JSON body into req.body
app.use(express.json())
app.use((req, res, next) => {
  console.log(req.method, req.url, req.body ?? '')
  next()
})
app.use('/api', api)

// Every other path: 404 with an error as JSON
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' })
})

app.listen(port, (error) => {
  if (error) {
    throw error
  }
  console.log(`Films listening on http://localhost:${port}`)
})

// An error in a route, such as a database that does not answer: 500 with an error as JSON. Express knows an error
// handler by its four parameters.
app.use((error, req, res, _next) => {
  console.error(error)
  res.status(500).json({ error: 'Something went wrong on the server' })
})
