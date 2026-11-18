const tasks = []

export function addTask(task) {
    // 1. Throw an Error if task is empty
    // 2. Add the task last in the list
    // 3. Return the new length of the list

    if (!task) {
        throw new error("Please enter a valid task.")
    }
    tasks.push(task);
    return tasks.length;
}

export function getTasks() {
    // 4. Return a copy of the list, so nobody outside can change it
    return [...tasks];
}

export function deleteTask(number) {
    // 5. Throw an Error if number is outside 1 .. tasks.length
    // 6. Remove the task and return it

    if (number < 1 || number > tasks.length) {
        throw new Error("Pleast enter a valid task number");
    } else {
        let removedItem = tasks.splice(number - 1, 1);
        console.log(`Task ${removedItem[0]} was removed`);
        return removedItem[0];
    }
}

export function clearTasks() {
    // 7. Empty the list (the tests need this)
    tasks.length = 0;
}


export function getTasksAsJson() {
    // 1. Make a new array with one object per task, like { number: 1, task: 'Wash clothes' }
    // 2. Return the array as a JSON string, indented with 2 spaces

    let jsonArray = [];

    for (let i = 0; i < tasks.length; i++) {
        let obj = {
            number: i + 1,
            task: tasks[i]
        }
        jsonArray.push(obj);
    }

    return JSON.stringify(jsonArray, null, 2);
}