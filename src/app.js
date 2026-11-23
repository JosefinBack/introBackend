import express from 'express'

const app = express()

app.get('/', (req, res) => {
  res.send('Hello World\n')
})

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello World' })
})

app.get('/api/hello/:name', (req, res) => {
  const greetings = { en: 'Hello', sv: 'Hej' }

  if (lang === undefined || lang === null) {
    lang = 'en'
  }
  //   let lang = req.query.lang ?? 'en'

  let name = req.params.name
  res.json({ message: `${greetings[lang]} ${name}` })
})

export default app
