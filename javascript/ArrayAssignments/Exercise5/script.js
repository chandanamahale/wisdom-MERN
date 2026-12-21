let names = [];
let input = document.getElementById("input");
let result = document.getElementById("result");
function addName() {
    let name = input.value.trim();
    if (name === "") return;
    names.push(name);
    input.value = "";
    displayNames();
}
function sortNames() {
    names.sort((a, b) => a.localeCompare(b));
    displayNames();
}
function reset() {
    names = [];
    input.value = "";
    displayNames();
}
function displayNames() {
    result.textContent = "";
    names.forEach(function(name, index) {
        let span = document.createElement("span");
        span.className = "name";
        span.textContent = name + (index < names.length - 1 ? ", " : "");
        result.appendChild(span);
    });
}