function value(i) { return document.getElementById("num" + i).value; }
function show(message) { document.getElementById("result").textContent = message; }

function run() {
    if (value(1).trim() === "") { show("Please enter all inputs"); return; }
    let n = Number(value(1));
    let result = "";
    for (let i = 1; i <= 10; i++) {
        result += n + " x " + i + " = " + n*i + "\n";
    }
    show(result);
}
