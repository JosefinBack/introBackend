// för att kunna köra filen i terminalen: node practice/1-20/main.js

import { addTask, getTasks, deleteTask, getTasksAsJson } from './todo.js'

addTask('Wash clothes');
addTask('Do the dishes');
addTask('Go for a walk');

function printTasks() {
    let tasks = getTasks();

    console.log("Your to-do list:")
    for (let i = 0; i < tasks.length; i++) {
        console.log(`${i + 1}. ${tasks[i]}`)
    }

}

function printTasksFronJson() {
    let JSONlist = JSON.parse(getTasksAsJson());

    if (JSONlist.length === 0) {
        console.log("The list is empty");
        return
    }

    console.log("Your to-do list: ");
    for (let i = 0; i < list.length; i++) {
        console.log(`${list[i].number}. ${list[i].task}`)
    }
}


printTasks();
deleteTask(2);
printTasks();

getTasksAsJson();

try {
    deleteTask(42)
} catch (error) {
    console.log(error.message)
}

console.log(getTasksAsJson());
printTasksFronJson();