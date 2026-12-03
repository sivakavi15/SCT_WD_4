function addTask() {
    const taskInput = document.getElementById("taskInput");
    const taskDate = document.getElementById("taskDate");

    const taskText = taskInput.value.trim();
    const dateValue = taskDate.value;

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const taskList = document.getElementById("taskList");

    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.style.width = "auto";

    checkbox.addEventListener("change", function () {
        li.classList.toggle("completed");
    });

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = taskText;

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit-btn";

    editBtn.onclick = function () {
        const updatedTask = prompt("Edit your task:", span.textContent);

        if (updatedTask !== null && updatedTask.trim() !== "") {
            span.textContent = updatedTask.trim();
        }
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    deleteBtn.onclick = function () {
        li.remove();
    };

    li.appendChild(checkbox);
    li.appendChild(span);

    if (dateValue !== "") {
        const dateSpan = document.createElement("span");
        dateSpan.className = "task-date";
        dateSpan.textContent = new Date(dateValue).toLocaleString();
        li.appendChild(dateSpan);
    }

    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    taskInput.value = "";
    taskDate.value = "";
}