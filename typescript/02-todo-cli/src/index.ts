import { log } from 'console';
import readline from 'readline';


type Task = {
    id : number;
    title: string;
};


const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


const tasks : Task[] = [];
let nextId = 1;


function showMenu(): void {
    console.log("\n--- Todo List ---");
    console.log("1. Add task");
    console.log("2. List tasks");
    console.log("3. Exit");
    rl.question("Choose an option: ", handleChoice);

}
    function handleChoice(choice: string): void {
        if (choice === '1') {
            rl.question("Enter task title: ", (title) =>{
                const newTask: Task = {id: nextId++, title};
                tasks.push(newTask);
                console.log(`Added: ${newTask.title}`);
                showMenu();
                
            })
        } else if (choice === '2'){
            console.log("\n--- Tasks ---");
            if (tasks.length === 0) {
                console.log("No tasks yet.");
            } else {
                tasks.forEach(task => console.log(`${task.id}. ${task.title}`)
                );
            }
            showMenu();
        } else if (choice === '3') {
            rl.close();
            console.log("Goodbye!");
        } else {
            console.log("Invalid option");
            showMenu();
        }
    }    
    
    
    showMenu();