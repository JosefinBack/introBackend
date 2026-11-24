import express from 'express'

const router = express.Router()

const greetings = {
    en: 'Hello',
    sv: 'Hej',
}

router.get('/hello', (req, res) => {
    res.json({ message: 'Hello World' })
})

router.get('/hello/:name', (req, res) => {

    let lang = req.query.lang
    if (lang === undefined || lang === null) {
        lang = 'en'
    }
    //   let lang = req.query.lang ?? 'en'

    if (!Object.hasOwn(greetings, lang)) {
        res.status(400).json({ error: `Unknown language: ${lang}` })
        return
    }

    let name = req.params.name
    res.json({ message: `${greetings[lang]} ${name}` })
})

export default router