import express from 'express'
import { getFilms, getFilm, getDirectors, searchFilms, addFilm, updateFilm, deleteFilm, getDirector } from './film.js'
import { validateFilm } from './validate.js'

/** What is wrong with a film in the body, or undefined when it can be saved. */
async function filmError(film) {
  const error = validateFilm(film)
  if (error) {
    return error
  }
  if (!(await getDirector(film.director_id))) {
    return `Director ${film.director_id} not found`
  }
  return undefined
}

const router = express.Router()

/** A whole number from the URL, or undefined when it is not one. */
function toId(value) {
  return /^\d+$/.test(value) ? Number(value) : undefined
}

router.put('/films/:id', async (req, res) => {
  const id = toId(req.params.id)
  if (id === undefined) {
    return res.status(400).json({ error: 'The id must be a whole number' })
  }
  const error = await filmError(req.body)
  if (error) {
    return res.status(400).json({ error })
  }
  const found = await updateFilm(id, req.body)
  if (found === 0) {
    return res.status(404).json({ error: `Film ${id} not found` })
  }
  res.json(await getFilm(id))
})

router.get('/directors', async (req, res) => {
  res.json(await getDirectors())
})

router.get('/films', async (req, res) => {
  if (req.query.search !== undefined) {
    return res.json(await searchFilms(req.query.search))
  }
  res.json(await getFilms());
});

// POST

router.post('/films', async (req, res) => {
  const error = await filmError(req.body);
  if (error) {
    return res.status(400).json({ error });
  }

  const id = await addFilm(req.body);
  res.location(`/api/films/${id}`);
  res.status(201).json(await getFilm(id));
});


// DELETE

router.delete('/films/:id', async function (req, res) {
  const id = toId(req.params.id)

  if (id === undefined) {
    return res.status(400).json({ error: 'The id must be a whole number' });
  }
  const deletedFilm = await deleteFilm(id)
  if (deletedFilm === 0) {
    return res.status(404).json({ error: `Film ${id} not found` });
  }
  res.status(200).json({ message: `Film ${id} is deleted` });
});

export default router
