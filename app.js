let tasks = Storage.getTasks();
let filter = "all";

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const themeToggle = document.getElementById("themeToggle");
const filterButtons = document.querySelectorAll(".filters button");

function addTask() {
    const text = taskInput.value.trim();
    if (!text) return;

    tasks.push({
        id: Utils.generateId(),
        text: text,
        completed: false
    });

    Storage.saveTasks(tasks);
    taskInput.value = "";
    UI.renderTasks(tasks, filter);
}

// Fix: ensure button click works
addBtn.addEventListener("click", addTask);

// Enter key support
taskInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

// Filter buttons
filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        filter = btn.dataset.filter;
        UI.renderTasks(tasks, filter);
    });
});

// Theme toggle
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

// Initial render
UI.renderTasks(tasks, filter);
