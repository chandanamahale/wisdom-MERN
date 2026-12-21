function value(i) { return document.getElementById("num" + i).value; }
function show(message) { document.getElementById("result").textContent = message; }

function run() {
    let target = Math.floor(Math.random() * 10) + 1;
    let guess = 0;
    let message = "Guess a number from 1 to 10";
    while (guess !== target) {
        let input = prompt(message);
        if (input === null) { show("Game cancelled"); return; }
        guess = Number(input);
        if (!Number.isInteger(guess) || guess < 1 || guess > 10) message = "Enter a number from 1 to 10";
        else if (guess < target) message = "Too low! Try again.";
        else if (guess > target) message = "Too high! Try again.";
    }
    show("Correct! You guessed the number.");
}
