import express from 'express'

const app = express()
const port = process.env.PORT ?? 3000

// Read a JSON body into req.body, when the request says Content-Type: application/json
app.use(express.json())

// Print each request in the terminal of the server: the method, the path, and the body when there is one
app.use((req, res, next) => {
  console.log(req.method, req.url, req.body ?? '')
  next()
})

// Every method on /echo: answer with what the request held
app.all('/echo', (req, res) => {
  res.json({ method: req.method, query: req.query, body: req.body })
})

app.listen(port, (error) => {
  if (error) {
    throw error
  }
  console.log(`Echo listening on http://localhost:${port}`)
})
