import express from 'express'
import { getFilms, getFilm, getDirectors, searchFilms } from '../3-30/film.js'

const router = express.Router()

/** A whole number from the URL, or undefined when it is not one. */
function toId(value) {
  return /^\d+$/.test(value) ? Number(value) : undefined
}

router.get('/films', async (req, res) => {
  res.json(await getFilms())
})

router.get('/films/:id', async (req, res) => {
  const id = toId(req.params.id)
  if (id === undefined) {
    return res.status(400).json({ error: 'The id must be a whole number' })
  }
  const film = await getFilm(id)
  if (!film) {
    return res.status(404).json({ error: `Film ${id} not found` })
  }
  res.json(film)
})

router.get('/directors', async (req, res) => {
  // Answer with all directors
  res.json(await getDirectors())
})

router.get('/films', async (req, res) => {
  // A search in the query string? Then answer with the films that searchFilms() finds, and return
  // Otherwise answer with all films, as before

  if (req.query.search !== undefined) {
    return res.json(await searchFilms(req.query.search))
  }
  res.json(await getFilms())
})

export default router
