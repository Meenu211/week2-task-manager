const UI = {
    taskList: document.getElementById("taskList"),
    totalTasks: document.getElementById("totalTasks"),
    completedTasks: document.getElementById("completedTasks"),

    renderTasks(tasks, filter) {
        this.taskList.innerHTML = "";

        let filtered = tasks.filter(task => {
            if (filter === "active") return !task.completed;
            if (filter === "completed") return task.completed;
            return true;
        });

        filtered.forEach((task, index) => {
            const li = document.createElement("li");
            li.draggable = true;
            li.dataset.index = index;

            if (task.completed) li.classList.add("completed");

            const span = document.createElement("span");
            span.textContent = task.text;

            // edit
            span.ondblclick = () => {
                const newText = prompt("Edit task:", task.text);
                if (newText) {
                    task.text = newText;
                    Storage.saveTasks(tasks);
                    UI.renderTasks(tasks, filter);
                }
            };

            // checkbox
            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = task.completed;
            checkbox.onchange = () => {
                task.completed = !task.completed;
                Storage.saveTasks(tasks);
                UI.renderTasks(tasks, filter);
            };

            // delete
            const delBtn = document.createElement("button");
            delBtn.textContent = "X";
            delBtn.onclick = () => {
                const realIndex = tasks.findIndex(t => t.id === task.id);
                tasks.splice(realIndex, 1);
                Storage.saveTasks(tasks);
                UI.renderTasks(tasks, filter);
            };

            li.appendChild(checkbox);
            li.appendChild(span);
            li.appendChild(delBtn);

            this.taskList.appendChild(li);
        });

        this.enableDragAndDrop(tasks);
        this.updateStats(tasks);
    },

    updateStats(tasks) {
        this.totalTasks.textContent = "Total: " + tasks.length;
        this.completedTasks.textContent =
            "Completed: " + tasks.filter(t => t.completed).length;
    },

    enableDragAndDrop(tasks) {
        let draggedIndex = null;

        const items = this.taskList.querySelectorAll("li");

        items.forEach(item => {
            item.addEventListener("dragstart", () => {
                draggedIndex = item.dataset.index;
                item.classList.add("dragging");
            });

            item.addEventListener("dragend", () => {
                item.classList.remove("dragging");
            });

            item.addEventListener("dragover", e => {
                e.preventDefault();
            });

            item.addEventListener("drop", () => {
                const targetIndex = item.dataset.index;

                const draggedTask = tasks.splice(draggedIndex, 1)[0];
                tasks.splice(targetIndex, 0, draggedTask);

                Storage.saveTasks(tasks);
                UI.renderTasks(tasks, "all");
            });
        });
    }
};
