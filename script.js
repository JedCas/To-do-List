
const taskBar = document.getElementById("taskBar")
const addButton = document.getElementById("taskButton");
const taskTitle = document.querySelector(".taskTitle");
const taskDescription = document.querySelector(".taskDescription");

let selectedTask = null;

function createTask(title, description, done = false){
    /*Function Creates a task and all of its properties*/

    /*Creates the task row where the clickable task is*/
    const taskRow = document.createElement("div");
    taskRow.className = "taskRow";


    /*Creates the actual task button with its title and description from dataset*/
    const newTask = document.createElement("button");
    newTask.className = "task";
    newTask.textContent = title;
    newTask.dataset.description = description;
    newTask.addEventListener("click",() => selectTask(newTask));

    /*Creates the checkable box */
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "taskCheck";
    checkbox.ariaLabel = "Mark as done";
    checkbox.checked = done;
    newTask.classList.toggle("done",done);

    checkbox.addEventListener("change", () => {
        newTask.classList.toggle("done", checkbox.checked);
        saveTasks();
    })

    /*Creates the delete button and Icon*/
    const deleteButton = document.createElement("button");
    deleteButton.className = "deleteButton";
    deleteButton.ariaLabel = "Delete Task";
    deleteButton.innerHTML = '<img src="trash.svg" width="16" alt="x">'
    deleteButton.addEventListener("click", () => deleteTask(taskRow, newTask));


    /*Finally appends the task to the taskRow and returns the taskRow*/
    taskRow.append(checkbox, newTask, deleteButton);
    taskBar.appendChild(taskRow);
    selectTask(newTask);
    return newTask;
}


addButton.addEventListener("click", () => {
    /*This function listens for click on the "New Task" button and
      calls on createTask then appends the taskRow*/
    const newTask = createTask("New Task", "");
    selectTask(newTask);
    saveTasks();
});

taskTitle.addEventListener("input", () => {
    if (selectedTask) {
        selectedTask.textContent = taskTitle.textContent || "Untitled";
    }
    saveTasks();
});

taskDescription.addEventListener("input", () => {
   if (taskDescription.innerText.trim() === ""){
       taskDescription.textContent = "";
   }
   if (selectedTask){
       selectedTask.dataset.description = taskDescription.innerText;
   }
   saveTasks();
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
    saveTasks();
    if (selectedTask === task){
        taskTitle.textContent = "Select a task";
        taskDescription.textContent = "";
    }
}

function saveTasks() {
    const tasks = [];
    document.querySelectorAll(".task").forEach((task) => {
        tasks.push({
            title: task.textContent,
            description: task.dataset.description,
            done: task.classList.contains("done")
        })
    })
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks(){
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach((task) => createTask(task.title, task.description, task.done));
}

loadTasks();