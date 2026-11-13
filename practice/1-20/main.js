// för att kunna köra filen i terminalen: node practice/1-20/main.js

import { addTask, getTasks, deleteTask } from './todo.js'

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
printTasks()
