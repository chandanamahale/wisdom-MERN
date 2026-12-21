function value(i) { return document.getElementById("num" + i).value; }
function show(message) { document.getElementById("result").textContent = message; }

function run() {
    let rows = 5, result = "";
    for (let i = 1; i <= rows; i++) {
        for (let j = 1; j <= rows-i; j++) result += " ";
        for (let j = 1; j <= i; j++) result += j;
        for (let j = i-1; j >= 1; j--) result += j;
        result += "\n";
    }
    show(result);
}
