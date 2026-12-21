function value(i) { return document.getElementById("num" + i).value; }
function show(message) { document.getElementById("result").textContent = message; }

function run() {
    if (value(1).trim() === "") { show("Please enter all inputs"); return; }
    let n = Number(value(1));
    if (!Number.isSafeInteger(n) || n < 0) { show("Enter a non-negative whole number"); return; }
    let reverse = 0;
    while (n > 0) {
        reverse = reverse * 10 + n % 10;
        n = Math.floor(n / 10);
    }
    show("Reversed number: " + reverse);
}
