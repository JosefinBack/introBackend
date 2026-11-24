import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import app from '../app.js'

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

test('GET /api/health says ok and the time', async () => {
    const res = await fetch(`${baseUrl}/api/health`)
    assert.equal(res.status, 200)
    const body = await res.json()
    assert.equal(body.status, 'ok')
    assert.ok(!Number.isNaN(Date.parse(body.time)))
})