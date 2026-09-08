"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const readline_1 = __importDefault(require("readline"));
const rl = readline_1.default.createInterface({
    input: process.stdin,
    output: process.stdout
});
const tasks = [];
let nextId = 1;
function showMenu() {
    console.log("\n--- Todo List ---");
    console.log("1. Add task");
    console.log("2. List tasks");
    console.log("3. Exit");
    rl.question("Choose an option: ", handleChoice);
}
function handleChoice(choice) {
    if (choice === '1') {
        rl.question("Enter task title: ", (title) => {
            const newTask = { id: nextId++, title };
            tasks.push(newTask);
            console.log(`Added: ${newTask.title}`);
            showMenu();
        });
    }
    else if (choice === '2') {
        console.log("\n--- Tasks ---");
        if (tasks.length === 0) {
            console.log("No tasks yet.");
        }
        else {
            tasks.forEach(task => console.log(`${task.id}. ${task.title}`));
        }
        showMenu();
    }
    else if (choice === '3') {
        rl.close();
        console.log("Goodbye!");
    }
    else {
        console.log("Invalid option");
        showMenu();
    }
}
showMenu();
