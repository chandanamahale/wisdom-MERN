function value(i) { return document.getElementById("num" + i).value; }
function show(message) { document.getElementById("result").textContent = message; }

function run() {
    if (value(1).trim() === "") { show("Please enter all inputs"); return; }
    let n = Math.abs(Number(value(1)));
    if (!Number.isSafeInteger(n)) { show("Enter a whole number"); return; }
    let sum = 0;
    do {
        sum += n % 10;
        n = Math.floor(n / 10);
    } while (n > 0);
    show("Sum of digits: " + sum);
}
