
// Uppgift 2 - 25 Health

import express from 'express'
import os from 'node:os'
const router = express.Router()

router.get('/', (req, res) => {
    let health = {
        status: 'ok',
        time: new Date().toISOString(),
        uptime: Math.round(process.uptime())
    }
    res.json(health)
})


// Del 4
function nodeInfo() {
    let obj = {
        version: process.version,
        platform: process.platform,
        pid: process.ppid
    }
    return obj
}

router.get('/node', (req, res) => {
    res.json(nodeInfo())
})


// Del 5
function memoryInfo() {
    const memoryUsage = process.memoryUsage();
    const heapUsedMemory = toMb(memoryUsage.heapUsed);

    const heapTotalUsed = toMb(memoryUsage.heapTotal);

    const rssTotal = toMb(memoryUsage.rss);

    let obj = {
        heapUsedMb: heapUsedMemory,
        heapTotalMb: heapTotalUsed,
        rssMb: rssTotal
    }
    return obj
}

function toMb(bytes) {
    return Math.round(bytes / 1024 / 1024)
}

router.get('/memory', (req, res) => {
    res.json(memoryInfo())
})


// Del 6
function systemInfo() {
    let obj = {
        hostname: os.hostname(),
        cpus: os.availableParallelism(),
        freeMemoryMb: toMb(os.freemem()),
        totalMemoryMb: toMb(os.totalmem()),
        loadAverage: os.loadavg()
    }
    return obj
}

router.get('/system', (req, res) => {
    res.json(systemInfo())
})


// Del 8
router.get('/?details=true', (req, res) => {
    const health = {
        status: 'ok',
        time: new Date().toISOString(),
        uptime: Math.round(process.uptime()),
    }
    if (req.query.details === 'true') {
        health.node = nodeInfo()
        health.memory = memoryInfo()
        health.system = systemInfo()
    }
    res.json(health)
})


// Del 7
router.get('/:part', (req, res) => {
    res.status(404).json({ error: `Unknown part: ${req.params.part}` })
})


export default router