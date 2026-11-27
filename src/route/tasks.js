/*Importera funktioer och annat*/
import express from 'express'
import { getTaskList, getTask } from '../model/todo.js'

/*Skapa routern*/
const router = express.Router()

/*Hjälpfunktioner*/
/* A whole number from the URL, or undefined when it is not one. */
function toId(value) {
  return /^\d+$/.test(value) ? Number(value) : undefined
}

/*Routes*/

router.get('/', (req, res) => {
  res.status(200)
  let resBody = getTaskList()
  return res.json(resBody)
})

router.get('/:id', (req, res) => {
  let taskID = toId(req.params.id)

  if (taskID !== undefined) {
    let task = getTask(taskID)

    if (task) {
      res.status(200)
      return res.json(task)
    } else {
      res.status(404)
      return res.json({ error: `Task ${req.params.id} not found` })
    }
  } else {
    res.status(400)
    return res.json({ error: 'The id must be a whole number' })
  }
})

/*Export*/
export default router
