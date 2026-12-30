import pool from './database.js'

/**
 * All films, with the name of their director, sorted by year.
 * @returns {Promise<object[]>}
 */
export async function getFilms() {
  const [rows] = await pool.query(`
    SELECT film.id, film.title, film.year, film.rating, director.name AS director
    FROM film
    JOIN director ON film.director_id = director.id
    ORDER BY film.year, film.title
  `)
  return rows
}

/**
 * The film with the id, or undefined if there is none.
 * @param {number} id
 * @returns {Promise<object|undefined>}
 */
export async function getFilm(id) {
  const [rows] = await pool.query('SELECT * FROM film WHERE id = ?', [id])
  return rows[0]
}

/**
 * The director with the id, or undefined if there is none.
 * @param {number} id
 * @returns {Promise<object|undefined>}
 */
export async function getDirector(id) {
  const [rows] = await pool.query('SELECT * FROM director WHERE id = ?', [id])
  return rows[0]
}

/**
 * All directors, sorted by name
 * @returns {Promise<object[]>}
 */
export async function getDirectors() {
  const [rows] = await pool.query(`SELECT * FROM director ORDER BY name`)
  return rows
}

/**
 * The films whose title contains the text.
 * @param {string} text
 * @returns {Promise<object[]>}
 */
export async function searchFilms(text) {
  const pattern = `%${text}%`
  const [rows] = await pool.query('SELECT id, title FROM film WHERE title LIKE ? ORDER BY title', [
    pattern,
  ])
  return rows
}

/**
 * Add a film, and give its new id.
 * @param {object} film with title, year, rating and director_id
 * @returns {Promise<number>}
 */
export async function addFilm({ title, year, rating, director_id }) {
  const [result] = await pool.query(
    'INSERT INTO film (title, year, rating, director_id) VALUES (?, ?, ?, ?)',
    [title, year, rating, director_id]
  )
  return result.insertId
}

/**
 * Replace every field of a film, and give the number of rows it found: 0 when there is no film with that id.
 * @param {number} id
 * @param {object} film with title, year, rating and director_id
 * @returns {Promise<number>}
 */
export async function updateFilm(id, { title, year, rating, director_id }) {
  const [result] = await pool.query(
    'UPDATE film SET title = ?, year = ?, rating = ?, director_id = ? WHERE id = ?',
    [title, year, rating, director_id, id]
  )
  return result.affectedRows
}

export async function deleteFilm(id) {
  const sql = 'DELETE FROM film WHERE id = ?'
  const [result] = await pool.query(sql, [id])

  return result.affectedRows
}
