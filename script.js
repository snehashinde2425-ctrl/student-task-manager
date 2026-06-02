let tasks = [];
let currentFilter = "all";

function addTask() {
    const input = document.getElementById("taskInput");

    if (input.value.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: input.value,
        completed: false
    });

    input.value = "";
    renderTasks();
}

function renderTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        if (currentFilter === "completed" && !task.completed) return;
        if (currentFilter === "pending" && task.completed) return;

        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task.text;

        if (task.completed) {
            span.classList.add("completed");
        }

        const btnDiv = document.createElement("div");

        const completeBtn = document.createElement("button");
        completeBtn.innerHTML = "✓";

        completeBtn.onclick = function() {
            tasks[index].completed = !tasks[index].completed;
            renderTasks();
        };

        const deleteBtn = document.createElement("button");
        deleteBtn.innerHTML = "✕";

        deleteBtn.onclick = function() {
            tasks.splice(index, 1);
            renderTasks();
        };

        btnDiv.appendChild(completeBtn);
        btnDiv.appendChild(deleteBtn);

        li.appendChild(span);
        li.appendChild(btnDiv);

        taskList.appendChild(li);
    });
}

function filterTasks(type) {
    currentFilter = type;
    renderTasks();
}