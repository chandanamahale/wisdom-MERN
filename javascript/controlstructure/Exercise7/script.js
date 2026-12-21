function value(i) { return document.getElementById("num" + i).value; }
function show(message) { document.getElementById("result").textContent = message; }

function run() {
    if (value(1).trim() === "") { show("Please enter all inputs"); return; }
    let n = Number(value(1));
    let prime = Number.isSafeInteger(n) && n > 1;
    for (let i = 2; prime && i*i <= n; i++) {
        if (n % i === 0) prime = false;
    }
    if (prime) show(n + " is a prime number.");
    else show(n + " is not a prime number.");
}
