
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const endDayBtn = document.getElementById("endDayBtn");
const summary = document.getElementById("summary");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function showTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.innerText = task.text;
        span.classList.add("task-text");

        const status = document.createElement("span");
        status.innerText = task.status;
        status.classList.add("status");

        if (task.status === "Done") {
            status.classList.add("done");
        } 
        else if (task.status === "Pending") {
            status.classList.add("pending");
        } 
        else {
            status.classList.add("not-completed");
        }

        // Done button
        const doneBtn = document.createElement("button");
        doneBtn.innerText = "Done";
        doneBtn.disabled = task.status !== "Pending";

        doneBtn.addEventListener("click", () => {
            tasks[index].status = "Done";
            saveTasks();
            showTasks();
        });

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";
        deleteBtn.addEventListener("click", () => {
            tasks.splice(index, 1);
            saveTasks();
            showTasks();
        });

        li.append(span, status, doneBtn, deleteBtn);
        taskList.appendChild(li);
    });

    updateSummary();
}

// Add task
function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: text,
        status: "Pending"
    });

    saveTasks();
    showTasks();

    taskInput.value = "";
}

addBtn.addEventListener("click", addTask);

// Enter key
taskInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        addTask();
    }
});

// End Day
endDayBtn.addEventListener("click", () => {

    tasks.forEach(task => {
        if (task.status === "Pending") {
            task.status = "Not Completed";
        }
    });

    saveTasks();
    showTasks();

    alert("Your day has been completed!");
});

// Summary
function updateSummary() {
    const done = tasks.filter(t => t.status === "Done").length;
    const pending = tasks.filter(t => t.status === "Pending").length;
    const notCompleted = tasks.filter(
        t => t.status === "Not Completed"
    ).length;

    summary.innerHTML = `
        Done: ${done} <br>
        Pending: ${pending} <br>
        Not Completed: ${notCompleted}
    `;
}

showTasks();
