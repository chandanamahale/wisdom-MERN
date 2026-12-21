function value(i) { return document.getElementById("num" + i).value; }
function show(message) { document.getElementById("result").textContent = message; }

function run() {
    if (value(1).trim() === "") { show("Please enter all inputs"); return; }
    let n = Number(value(1));
    if (n > 0) show("Positive Number");
    else if (n < 0) show("Negative Number");
    else show("Zero");
}
