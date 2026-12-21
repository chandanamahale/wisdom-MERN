function value(i) { return document.getElementById("num" + i).value; }
function show(message) { document.getElementById("result").textContent = message; }

function run() {
    if (value(1).trim() === "") { show("Please enter all inputs"); return; }
    let str = value(1), reverse = "";
    for (let i = str.length - 1; i >= 0; i--) reverse += str[i];
    if (str === reverse) show(str + " is a palindrome.");
    else show(str + " is not a palindrome.");
}
