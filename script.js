
const taskBar = document.getElementById("taskBar")
const addButton = document.getElementById("taskButton");
const taskTitle = document.querySelector(".taskTitle");
const taskDescription = document.querySelector(".taskDescription");

let selectedTask = null;

addButton.addEventListener("click", () => {
    const newTask = document.createElement("button");
    newTask.className = "task";
    taskBar.appendChild(newTask);
    newTask.textContent = "New Task";
    newTask.dataset.description = "";
    selectTask(newTask);
    newTask.addEventListener("click",() => selectTask(newTask))
});

taskTitle.addEventListener("input", () => {
    if (selectedTask) {
        selectedTask.textContent = taskTitle.textContent;
    }
});

taskDescription.addEventListener("input", () => {
   if (taskDescription.innerText.trim() === ""){
       taskDescription.textContent = "";
   }
   if (selectedTask){
       selectedTask.dataset.description = taskDescription.innerText;
   }
});

function selectTask(task){
    if (selectedTask){
        selectedTask.style.backgroundColor = "";
        selectedTask.style.transform = "";
    }
    task.style.backgroundColor = "#cccccc";
    task.style.transform = "scale(0.97)";
    selectedTask = task;
    taskTitle.textContent = task.textContent;
    taskDescription.textContent = task.dataset.description;
}


function removeTask(array, taskToRemove) {
    let newArr = [];
    array.forEach((task) => {
       if (!task.includes(taskToRemove)){
           newArr.push(task)
       }
    });
    return newArr;
}

function addTask(array, task){
    array.push(task);
}

class Task {
    constructor(taskTitle, taskID) {
        this._taskTitle = taskTitle;
        this._taskID = taskID;
    }
}