function value(i) { return document.getElementById("num" + i).value; }
function show(message) { document.getElementById("result").textContent = message; }

function run() {
    if (value(1).trim() === "") { show("Please enter all inputs"); return; }
    let str = value(1).toLowerCase();
    let vowels = 0, consonants = 0;
    for (let i = 0; i < str.length; i++) {
        let ch = str[i];
        if ("aeiou".includes(ch)) vowels++;
        else if (ch >= "a" && ch <= "z") consonants++;
    }
    show("Vowels: " + vowels + "\nConsonants: " + consonants);
}
