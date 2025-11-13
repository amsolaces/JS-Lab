// Get essential elements via getElementById
const input = document.getElementById("new-task");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");

// Add task
addBtn.addEventListener("click", addTask);
input.addEventListener("keypress", function(e) {
    if(e.key === "Enter") addTask();
});

function addTask() {
    const text = input.value.trim();
    if (!text) return;
    createTaskElement(text);
    input.value = "";
}

// Create and append new task element
function createTaskElement(text) {
    const li = document.createElement("li");
    li.className = "task";
    // Task text span
    const span = document.createElement("span");
    span.textContent = text;
    // Actions (edit/delete)
    const actions = document.createElement("span");
    actions.className = "task-actions";
    actions.innerHTML = `
        <button class="edit-btn" title="Edit">&#9998;</button>
        <button class="delete-btn" title="Delete">&times;</button>
    `;
    li.appendChild(span);
    li.appendChild(actions);
    todoList.appendChild(li);

    // Edit functionality using querySelector
    actions.querySelector(".edit-btn").addEventListener("click", function() {
        editTask(li, span);
    });

    // Delete functionality
    actions.querySelector(".delete-btn").addEventListener("click", function() {
        li.remove();
    });
}

// Edit a task
function editTask(taskLi, textSpan) {
    const original = textSpan.textContent;
    // Create input field with original text
    const editInput = document.createElement("input");
    editInput.type = "text";
    editInput.value = original;
    editInput.className = "edit-input";
    // Replace text with input field
    taskLi.replaceChild(editInput, textSpan);
    // Save & Cancel buttons
    const actions = taskLi.querySelector(".task-actions");
    actions.innerHTML = `
        <button class="save-btn" title="Save">&#10003;</button>
        <button class="cancel-btn" title="Cancel">&times;</button>
    `;
    // Save event
    actions.querySelector(".save-btn").addEventListener("click", function() {
        const newText = editInput.value.trim();
        if (newText) {
            textSpan.textContent = newText;
            taskLi.replaceChild(textSpan, editInput);
            restoreActions(actions, taskLi, textSpan);
        }
    });
    // Cancel event
    actions.querySelector(".cancel-btn").addEventListener("click", function() {
        taskLi.replaceChild(textSpan, editInput);
        restoreActions(actions, taskLi, textSpan);
    });
    // Support Enter key for save
    editInput.addEventListener("keypress", function(e){
        if(e.key === "Enter") actions.querySelector(".save-btn").click();
    });
}

// Restore actions after edit
function restoreActions(actions, taskLi, textSpan) {
    actions.innerHTML = `
        <button class="edit-btn" title="Edit">&#9998;</button>
        <button class="delete-btn" title="Delete">&times;</button>
    `;
    actions.querySelector(".edit-btn").addEventListener("click", function() {
        editTask(taskLi, textSpan);
    });
    actions.querySelector(".delete-btn").addEventListener("click", function() {
        taskLi.remove();
    });
}
