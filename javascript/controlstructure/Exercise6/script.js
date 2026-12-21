function value(i) { return document.getElementById("num" + i).value; }
function show(message) { document.getElementById("result").textContent = message; }

function run() {
    let result = "";
    for (let i = 1; i <= 50; i++) {
        if (i % 3 === 0 && i % 5 === 0) result += "FizzBuzz ";
        else if (i % 3 === 0) result += "Fizz ";
        else if (i % 5 === 0) result += "Buzz ";
        else result += i + " ";
    }
    show(result);
}
