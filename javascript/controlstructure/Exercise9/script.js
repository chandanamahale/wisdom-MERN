function value(i) { return document.getElementById("num" + i).value; }
function show(message) { document.getElementById("result").textContent = message; }

function run() {
    if (value(1).trim() === "") { show("Please enter all inputs"); return; }
    if (value(2).trim() === "") { show("Please enter all inputs"); return; }
    if (value(3).trim() === "") { show("Please enter all inputs"); return; }
    let a = Number(value(1)), b = Number(value(2)), c = Number(value(3));
    if (a >= b && a >= c) show("Largest: " + a);
    else if (b >= a && b >= c) show("Largest: " + b);
    else show("Largest: " + c);
}
