function value(i) { return document.getElementById("num" + i).value; }
function show(message) { document.getElementById("result").textContent = message; }

function run() {
    if (value(1).trim() === "") { show("Please enter all inputs"); return; }
    let n = Number(value(1));
    if (!Number.isInteger(n) || n < 1 || n > 100) { show("Enter a count from 1 to 100"); return; }
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        let input = prompt("Enter number " + i);
        if (input === null) { show("Cancelled"); return; }
        if (input.trim() === "" || !Number.isFinite(Number(input))) { show("Invalid number"); return; }
        sum += Number(input);
    }
    show("Sum: " + sum + "\nAverage: " + sum/n);
}
