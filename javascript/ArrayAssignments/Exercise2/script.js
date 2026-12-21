let marks = [];
let input = document.getElementById("input");
let result = document.getElementById("result");
function addMark() {
    let mark = Number(input.value);
    if (input.value.trim() === "" || !Number.isFinite(mark) || mark < 0 || mark > 100) {
        result.textContent = "Enter marks between 0 and 100.";
        return;
    }
    marks.push(mark);
    document.getElementById("marks").textContent = "Marks: " + marks.join(", ");
    input.value = "";
    result.textContent = "";
}
function calculate() {
    if (marks.length === 0) { result.textContent = "Add marks first."; return; }
    let total = marks.reduce((sum, mark) => sum + mark, 0);
    let average = total / marks.length;
    result.textContent = `Total Marks: ${total}\nAverage Marks: ${average.toFixed(2)}\nHighest Mark: ${Math.max(...marks)}\nLowest Mark: ${Math.min(...marks)}`;
}
function reset() {
    marks = [];
    input.value = "";
    result.textContent = "";
    document.getElementById("marks").textContent = "";
}