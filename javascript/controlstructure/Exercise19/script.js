function value(i) { return document.getElementById("num" + i).value; }
function show(message) { document.getElementById("result").textContent = message; }

function run() {
    if (value(1).trim() === "") { show("Please enter all inputs"); return; }
    let n = Number(value(1));
    if (!Number.isSafeInteger(n) || n < 0) { show("Enter a non-negative whole number"); return; }
    let original = n, power = String(n).length, sum = 0;
    while (n > 0) {
        let digit = n % 10;
        sum += Math.pow(digit, power);
        n = Math.floor(n / 10);
    }
    if (sum === original) show(original + " is an Armstrong number.");
    else show(original + " is not an Armstrong number.");
}
