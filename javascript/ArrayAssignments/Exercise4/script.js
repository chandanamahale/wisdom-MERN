let numbers = [];
let input = document.getElementById("input");
function addNumber() {
    let num = Number(input.value);
    if (input.value.trim() === "" || !Number.isSafeInteger(num)) {
        document.getElementById("error").textContent = "Please enter a valid whole number.";
        return;
    }
    numbers.push(num);
    document.getElementById("original").textContent = numbers.join(", ");
    document.getElementById("error").textContent = "";
    document.getElementById("even").textContent = "";
    document.getElementById("odd").textContent = "";
    input.value = "";
}
function showEven() {
    let even = numbers.filter(num => num % 2 === 0);
    document.getElementById("even").textContent = even.join(", ");
}
function showOdd() {
    let odd = numbers.filter(num => num % 2 !== 0);
    document.getElementById("odd").textContent = odd.join(", ");
}
function clearAll() {
    numbers = [];
    input.value = "";
    ["original", "even", "odd", "error"].forEach(id => document.getElementById(id).textContent = "");
}