function value(i) { return document.getElementById("num" + i).value; }
function show(message) { document.getElementById("result").textContent = message; }

function run() {
    let result = "";
    for (let i = 1; i <= 20; i++) {
        if (i % 2 === 0) result += i + " ";
    }
    show(result);
}
