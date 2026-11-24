import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import app from './app.js'

let server
let baseUrl

// Start the app on a free port before the tests, stop it after.
before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, resolve)
  })
  baseUrl = `http://localhost:${server.address().port}`
})

after(() => server.close())

test('GET / says Hello World', async () => {
  const res = await fetch(`${baseUrl}/`)
  assert.equal(res.status, 200)
  assert.equal(await res.text(), 'Hello World\n')
})

test('an unknown path gives 404', async () => {
  const res = await fetch(`${baseUrl}/nope`)
  assert.equal(res.status, 404)
})

test('GET /api/hello answers with JSON', async () => {
  const res = await fetch(`${baseUrl}/api/hello`)
  assert.equal(res.status, 200)
  assert.match(res.headers.get('content-type'), /application\/json/)
  assert.deepEqual(await res.json(), { message: 'Hello World' })
})

test('GET /api/hello/:name greets the name', async () => {
  const res = await fetch(`${baseUrl}/api/hello/Ada`)
  assert.equal(res.status, 200)
  assert.deepEqual(await res.json(), { message: 'Hello Ada' })
})


test('?lang=sv greets in Swedish', async () => {
  const res = await fetch(`${baseUrl}/api/hello/Ada?lang=sv`)
  assert.equal(res.status, 200)
  assert.deepEqual(await res.json(), { message: 'Hej Ada' })

  // 1. Fetch /api/hello/Ada?lang=sv
  // 2. Check that the status is 200
  // 3. Check that the body is { message: 'Hej Ada' }
})


test('an unknown language gives 400', async () => {
  const res = await fetch(`${baseUrl}/api/hello/Ada?lang=xx`)
  assert.equal(res.status, 400)
  assert.match(res.headers.get('Content-Type'), /application\/json/)
  assert.deepEqual(await res.json(), { error: 'Unknown language: xx' })

  // 1. Fetch /api/hello/Ada?lang=xx
  // 2. Check that the status is 400 and the Content-Type is JSON
  // 3. Check that the body is { error: 'Unknown language: xx' }
})
