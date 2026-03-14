const fs = require("fs");
const filePath = "./tasks.json";

const loadTasks = () => {
  try {
    const dataBuffer = fs.readFileSync(filePath);
    const dataJSON = dataBuffer.toString();
    const tasks = JSON.parse(dataJSON);
    return tasks
  } catch (error) {
    return [];
  }
};

const saveTasks = (tasks) => {
  const DataJSON = JSON.stringify(tasks);
  fs.writeFileSync(filePath, DataJSON);
};

const removeTask = (taskIndex) => {
  const tasks = loadTasks();

  const filteredTasks = tasks.filter((_, index) => index !== taskIndex - 1);

  if (tasks.length === filteredTasks.length) {
    console.log("Task not found!");
    return;
  }

  saveTasks(filteredTasks);
  console.log("Task removed successfully");
};

const addTask = (task) => {
  const tasks = loadTasks();
  tasks.push({ task });
  saveTasks(tasks);
  console.log("Taks added", task);
};

const listTasks = () => {
  const tasks = loadTasks();
  if (tasks.length === 0) {
    console.log("No tasks found.");
    return;
  }
  tasks.forEach((task, indx) => console.log(`${indx + 1} - ${task.task}`));
};

const command = process.argv[2];
const argument = process.argv[3];

if (command === "add") {
  addTask(argument);
} else if (command === "list") {
  listTasks()
} else if (command === "remove") {
  removeTask(parseInt(argument));
} else {
  console.log("Command not found!");
}
