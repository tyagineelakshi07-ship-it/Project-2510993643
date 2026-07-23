const input = document.getElementById("input");
const btn = document.getElementById("btn");
const list = document.getElementById("list");

// Array to store todos
let todos = [];

// Load data from localStorage
if (localStorage.getItem("todos")) {
    todos = JSON.parse(localStorage.getItem("todos"));
}

// Show tasks when page loads
renderTodo();

// Add button event
btn.addEventListener("click", addTodo);

// Add Task
function addTodo() {

    let task = input.value;

    if (task == "") {
        alert("Please Enter a Task");
        return;
    }

    let todo = {
        text: task,
        completed: false
    };

    // Add object to array
    todos.push(todo);

    // Save and display
    saveData();
    renderTodo();

    // Clear input
    input.value = "";
}

// Display all tasks
function renderTodo() {

    list.innerHTML = "";

    for (let i = 0; i < todos.length; i++) {
        createTodoItem(todos[i], i);
    }

}

// Create one task
function createTodoItem(todo, index) {

    let li = document.createElement("li");

    // Checkbox
    let check = document.createElement("input");
    check.type = "checkbox";
    check.checked = todo.completed;

    check.onclick = function () {
        todo.completed = !todo.completed;
        saveData();
        renderTodo();
    };

    // Task Text
    let span = document.createElement("span");
    span.innerText = todo.text;

    if (todo.completed) {
        span.classList.add("completed");
    }

    // Edit Button
    let edit = document.createElement("button");
    edit.innerText = "Edit";

    edit.onclick = function () {

        let newTask = prompt("Edit Task", todo.text);

        if (newTask !== null && newTask !== "") {
            todo.text = newTask;
            saveData();
            renderTodo();
        }

    };

    // Delete Button
    let del = document.createElement("button");
    del.innerText = "Delete";

    del.onclick = function () {

        todos.splice(index, 1);
        saveData();
        renderTodo();

    };

    // Add everything to li
    li.appendChild(check);
    li.appendChild(span);
    li.appendChild(edit);
    li.appendChild(del);

    // Add li to ul
    list.appendChild(li);

}

// Save data in localStorage
function saveData() {
    localStorage.setItem("todos", JSON.stringify(todos));
}