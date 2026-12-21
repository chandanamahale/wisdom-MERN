function value(i) { return document.getElementById("num" + i).value; }
function show(message) { document.getElementById("result").textContent = message; }

function run() {
    let result = "";
    for (let i = 1; i <= 4; i++) {
        for (let j = 1; j <= i; j++) result += "*";
        result += "\n";
    }
    show(result);
}
