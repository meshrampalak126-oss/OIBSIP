// ========================================
// TaskFlow To-Do App
// Author : Palak Meshram
// ========================================

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTask");

const pendingList = document.getElementById("pendingList");
const completedList = document.getElementById("completedList");

const pendingCount = document.getElementById("pendingCount");
const completedCount = document.getElementById("completedCount");

const pendingEmpty = document.getElementById("pendingEmpty");
const completedEmpty = document.getElementById("completedEmpty");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// ===============================
// Save Tasks
// ===============================

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ===============================
// Timestamp
// ===============================

function getTime() {

    const now = new Date();

    return now.toLocaleString();

}

// ===============================
// Render Tasks
// ===============================

function renderTasks() {

    pendingList.innerHTML = "";
    completedList.innerHTML = "";

    let pending = 0;
    let completed = 0;

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        const info = document.createElement("div");
        info.className = "task-info";

        const title = document.createElement("div");
        title.className = "task-text";

        if (task.completed)
            title.classList.add("completed");

        title.textContent = task.text;

        const time = document.createElement("small");
        time.className = "time";
        time.textContent = task.time;

        info.appendChild(title);
        info.appendChild(time);

        const actions = document.createElement("div");
        actions.className = "actions";

        // Complete Button

        const completeBtn = document.createElement("button");

        completeBtn.className = "complete";

        completeBtn.textContent = task.completed
            ? "Undo"
            : "Complete";

        completeBtn.onclick = () => {

            task.completed = !task.completed;

            saveTasks();

            renderTasks();

        };

        // Edit Button

        const editBtn = document.createElement("button");

        editBtn.className = "edit";

        editBtn.textContent = "Edit";

        editBtn.onclick = () => {

            const updated = prompt("Edit Task", task.text);

            if (updated && updated.trim() !== "") {

                task.text = updated.trim();

                saveTasks();

                renderTasks();

            }

        };

        // Delete Button

        const deleteBtn = document.createElement("button");

        deleteBtn.className = "delete";

        deleteBtn.textContent = "Delete";

        deleteBtn.onclick = () => {

            if (confirm("Delete this task?")) {

                tasks.splice(index, 1);

                saveTasks();

                renderTasks();

            }

        };

        actions.append(
            completeBtn,
            editBtn,
            deleteBtn
        );

        li.append(info, actions);

        if (task.completed) {

            completedList.appendChild(li);

            completed++;

        }

        else {

            pendingList.appendChild(li);

            pending++;

        }

    });

    pendingCount.textContent = pending;

    completedCount.textContent = completed;

    pendingEmpty.style.display =
        pending === 0 ? "block" : "none";

    completedEmpty.style.display =
        completed === 0 ? "block" : "none";

}

// ===============================
// Add Task
// ===============================

function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {

        alert("Please enter a task.");

        return;

    }

    tasks.push({

        text: text,

        completed: false,

        time: getTime()

    });

    taskInput.value = "";

    saveTasks();

    renderTasks();

}

// ===============================
// Events
// ===============================

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function (e) {

    if (e.key === "Enter")

        addTask();

});

// ===============================
// Initial Render
// ===============================

renderTasks();