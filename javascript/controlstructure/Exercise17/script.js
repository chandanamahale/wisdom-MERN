function value(i) { return document.getElementById("num" + i).value; }
function show(message) { document.getElementById("result").textContent = message; }

function run() {
    if (value(1).trim() === "") { show("Please enter all inputs"); return; }
    let n = Number(value(1));
    if (!Number.isInteger(n) || n < 1 || n > 1000000) { show("Enter a positive integer up to 1000000"); return; }
    let result = "";
    for (let i = 1; i <= n; i++) {
        if (n % i === 0) result += i + " ";
    }
    show("Divisors: " + result);
}
