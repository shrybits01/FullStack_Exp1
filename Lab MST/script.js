let taskInput = document.getElementById("taskName");
let priority = document.getElementById("priority");
let addBtn = document.getElementById("addBtn");

let showAll = document.getElementById("showAll");
let showCompleted = document.getElementById("showCompleted");
let showPending = document.getElementById("showPending");

let taskList = document.getElementById("taskList");

let tasks = [];


// ADD TASK
addBtn.addEventListener("click", function(){

    let taskText = taskInput.value;

    if(taskText === ""){
        alert("Enter task name");
        return;
    }

    let task = {
        name: taskText,
        priority: priority.value,
        completed: false
    };

    tasks.push(task);

    taskInput.value = "";

    displayTasks(tasks);

});




// DISPLAY TASKS
function displayTasks(taskArray){

    taskList.innerHTML = "";

    taskArray.forEach(function(task,index){

        let li = document.createElement("li");

        let text = document.createElement("span");
        text.innerText = task.name + " (" + task.priority + ")";

        if(task.completed){
            text.style.textDecoration = "line-through";
        }


        // COMPLETE BUTTON
        let completeBtn = document.createElement("button");
        completeBtn.innerText = "Complete";

        completeBtn.addEventListener("click", function(){

            tasks[index].completed = true;

            displayTasks(tasks);

        });


        // DELETE BUTTON
        let deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";

        deleteBtn.addEventListener("click", function(){

            tasks.splice(index,1);

            displayTasks(tasks);

        });


        li.appendChild(text);
        li.appendChild(completeBtn);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });

}



// SHOW ALL
showAll.addEventListener("click", function(){

    displayTasks(tasks);

});



// COMPLETED
showCompleted.addEventListener("click", function(){

    let completedTasks = tasks.filter(function(task){
        return task.completed === true;
    });

    displayTasks(completedTasks);

});



// PENDING
showPending.addEventListener("click", function(){

    let pendingTasks = tasks.filter(function(task){
        return task.completed === false;
    });

    displayTasks(pendingTasks);

});