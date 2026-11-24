import express from 'express'
const router = express.Router()

router.get('/', (req, res) => {
    let health = {
        status: 'ok',
        time: new Date().toISOString(),
        uptime: Math.round(process.uptime())
    }
    res.json(health)
})



export default router