let tasks = [];
let input = document.getElementById("input");
let result = document.getElementById("result");
function addTask() {
    let task = input.value.trim();
    if (task === "") return;
    tasks.push(task);
    input.value = "";
    displayTasks();
}
function deleteTask(index) {
    tasks.splice(index, 1);
    displayTasks();
}
function clearAll() {
    tasks = [];
    input.value = "";
    displayTasks();
}
function displayTasks() {
    result.textContent = "";
    tasks.forEach(function(task, index) {
        let li = document.createElement("li");
        li.textContent = task;
        let button = document.createElement("button");
        button.textContent = "Delete";
        button.onclick = function() { deleteTask(index); };
        li.appendChild(button);
        result.appendChild(li);
    });
}