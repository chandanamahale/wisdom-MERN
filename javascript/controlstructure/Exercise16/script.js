function value(i) { return document.getElementById("num" + i).value; }
function show(message) { document.getElementById("result").textContent = message; }

function run() {
    if (value(1).trim() === "") { show("Please enter all inputs"); return; }
    let year = Number(value(1));
    if (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)) show(year + " is a leap year.");
    else show(year + " is not a leap year.");
}
