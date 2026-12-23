
const taskBar = document.getElementById("taskBar")
const addButton = document.getElementById("taskButton");
const taskTitle = document.querySelector(".taskTitle");
const taskDescription = document.querySelector(".taskDescription");

let selectedTask = null;

function createTask(title, description){
    const taskRow = document.createElement("div");
    taskRow.className = "taskRow";

    const newTask = document.createElement("button");
    newTask.className = "task";
    newTask.textContent = "New Task";
    newTask.dataset.description = "";
    newTask.addEventListener("click",() => selectTask(newTask));

    const deleteButton = document.createElement("button");
    deleteButton.className = "deleteButton";
    deleteButton.ariaLabel = "Delete Task";
    deleteButton.innerHTML = '<img src="trash.svg" width="16" alt="x">'
    deleteButton.addEventListener("click", () => deleteTask(taskRow, newTask));

    taskRow.append(newTask, deleteButton);
    taskBar.appendChild(taskRow);
    selectTask(newTask);
}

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


function deleteTask(taskRow, task) {
    taskRow.remove();

    if (selectedTask === task){
        taskTitle.textContent = "Select a task";
        taskDescription.textContent = "";
    }
}