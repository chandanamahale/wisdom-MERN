function value(i) { return document.getElementById("num" + i).value; }
function show(message) { document.getElementById("result").textContent = message; }

function run() {
    if (value(1).trim() === "") { show("Please enter all inputs"); return; }
    let n = Number(value(1));
    if (!Number.isInteger(n) || n < 0 || n > 170) { show("Enter a whole number from 0 to 170"); return; }
    let i = n, fact = 1;
    while (i > 0) { fact *= i; i--; }
    show("Factorial of " + n + ": " + fact);
}
