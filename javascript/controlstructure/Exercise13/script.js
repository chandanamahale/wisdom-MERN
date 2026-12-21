function value(i) { return document.getElementById("num" + i).value; }
function show(message) { document.getElementById("result").textContent = message; }

function run() {
    let even = 0, odd = 0;
    for (let i = 1; i <= 100; i++) {
        if (i % 2 === 0) even += i;
        else odd += i;
    }
    show("Sum of even numbers: " + even + "\nSum of odd numbers: " + odd);
}
