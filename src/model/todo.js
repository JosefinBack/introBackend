const tasks = []

export function addTask(task) {
  if (!task) {
    throw new Error('Please enter a valid task.')
  }
  tasks.push(task)
  return tasks.length
}

export function getTasks() {
  return [...tasks]
}

export function deleteTask(number) {
  if (number < 1 || number > tasks.length) {
    throw new Error('Pleast enter a valid task number')
  } else {
    let removedItem = tasks.splice(number - 1, 1)
    console.log(`Task ${removedItem[0]} was removed`)
    return removedItem[0]
  }
}

export function clearTasks() {
  tasks.length = 0
}

export function getTasksAsJson() {
  let jsonArray = []

  for (let i = 0; i < tasks.length; i++) {
    let obj = {
      number: i + 1,
      task: tasks[i],
    }
    jsonArray.push(obj)
  }

  return JSON.stringify(jsonArray, null, 2)
}

//Uppgift 2-50-todo-api

export function getTaskList() {
  // 1. Return all tasks as an array of objects { id, task }, where id is the number of the task (1, 2, 3 ...)

  let taskArray = []

  for (let i = 0; i < tasks.length; i++) {
    let obj = {
      id: i + 1,
      task: tasks[i],
    }
    taskArray.push(obj)
  }
  return taskArray
}

export function getTask(id) {
  // 2. Return the task with that id as { id, task }, or undefined when there is none

  let allTasks = getTaskList()

  for (let task of allTasks) {
    if (task.id === id) {
      return task
    }
  }
  return undefined
}
