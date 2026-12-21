function value(i) { return document.getElementById("num" + i).value; }
function show(message) { document.getElementById("result").textContent = message; }

function run() {
    if (value(1).trim() === "") { show("Please enter all inputs"); return; }
    let n = Number(value(1));
    if (!Number.isInteger(n) || n < 1 || n > 79) { show("Enter a count from 1 to 79"); return; }
    let a = 0, b = 1, result = "";
    for (let i = 1; i <= n; i++) {
        result += a + " ";
        let next = a + b;
        a = b; b = next;
    }
    show("Fibonacci sequence: " + result);
}
