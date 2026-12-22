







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

    get taskTitle() {
        return this._taskTitle;
    }

    set taskTitle(value) {
        this._taskTitle = value;
    }

    get taskID() {
        return this._taskID;
    }

    set taskID(value) {
        this._taskID = value;
    }
}