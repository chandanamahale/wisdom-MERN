function getString() {
    return document.getElementById("str").value;
}

function showResult(result) {
    document.getElementById("result").innerText = result;
}

function countVowels() {
    let str = getString().toLowerCase();
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        if (str[i] == 'a' || str[i] == 'e' ||
            str[i] == 'i' || str[i] == 'o' ||
            str[i] == 'u') {
            count++;
        }
    }

    showResult("Total Vowels: " + count);
}

function palindrome() {
    let str = getString();
    let reverse = "";

    for (let i = str.length - 1; i >= 0; i--) {
        reverse = reverse + str[i];
    }

    if (str == reverse) {
        showResult("Palindrome");
    } else {
        showResult("Not a Palindrome");
    }
}

function firstWord() {
    let str = getString().trim();

    let words = str.split(" ");

    showResult(words[0]);
}

function replaceSpaces() {
    let str = getString();

    let result = str.replaceAll(" ", "-");

    showResult(result);
}

function splitWords() {
    let str = getString().trim();

    let words = str === "" ? [] : str.split(/\s+/);

    showResult(JSON.stringify(words));
}

function titleCase() {
    let str = getString();

    let words = str.split(" ");

    for (let i = 0; i < words.length; i++) {
        words[i] = words[i].charAt(0).toUpperCase()
                   + words[i].slice(1);
    }

    showResult(words.join(" "));
}

function reverseString() {
    let str = getString();
    let reverse = "";

    for (let i = str.length - 1; i >= 0; i--) {
        reverse = reverse + str[i];
    }

    showResult(reverse);
}

function countCharacter() {
    let str = getString();

    let ch = prompt("Enter a character:");

    if (ch === null || ch.length !== 1) {
        showResult("Enter only one character");
        return;
    }

    let count = 0;

    for (let i = 0; i < str.length; i++) {
        if (str[i] == ch) {
            count++;
        }
    }

    showResult("Total Occurrences: " + count);
}

function removeSpecial() {
    let str = getString();

    let result = str.replace(/[^a-zA-Z0-9]/g, "");

    showResult(result);
}
function checkCharacter() {
    let str = getString();

    if (str.length === 0) {
        showResult("Enter a string");
    }
    else if (str[0] == str[str.length - 1]) {
        showResult("Same Character");
    } else {
        showResult("Different Characters");
    }
}

function capitalize() {
    let str = getString();

    showResult(str.toUpperCase());
}

function lowerCase() {
    let str = getString();

    showResult(str.toLowerCase());
}

function clearData() {
    document.getElementById("str").value = "";

    showResult("Result");
}