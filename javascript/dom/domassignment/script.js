document.body.style.backgroundColor = "#680150";

let heading = document.createElement("h1");

heading.textContent = "Welcome to My Dynamic Page";
heading.style.color = "white";
heading.style.textAlign = "center";
heading.style.fontSize = "2.5rem";
heading.style.marginTop = "20px";

document.body.appendChild(heading);

let para = document.createElement("p");

para.textContent = "This page is fully created using JavaScript!";
para.style.color = "#ddd";
para.style.fontSize = "1.2rem";
para.style.textAlign = "center";
para.style.maxWidth = "600px";
para.style.margin = "20px auto";
para.style.lineHeight = "1.6";

document.body.appendChild(para);


let button = document.createElement("button");

button.textContent = "Click Me";
button.style.display = "block";
button.style.margin = "20px auto";
button.style.padding = "12px 24px";
button.style.fontSize = "1.2rem";
button.style.border = "none";
button.style.borderRadius = "8px";
button.style.cursor = "pointer";
button.style.backgroundColor = "#ff9800";
button.style.color = "white";
button.style.boxShadow = "2px 2px 10px rgba(0,0,0,0.3)";

document.body.appendChild(button);

button.addEventListener("mouseover", function () {
    button.style.backgroundColor = "#e65100";
});

button.addEventListener("mouseout", function () {
    button.style.backgroundColor = "#ff9800";
});

button.addEventListener("mouseover", function () {
    button.style.backgroundColor = "#e65100";
});

button.addEventListener("mouseout", function () {
    button.style.backgroundColor = "#ff9800";
});


let img = document.createElement("img");

img.src = "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200";
img.style.width = "100%";
img.style.height = "100vh";
img.style.objectFit = "cover";
img.style.display = "block";
img.style.margin = "0 auto";

document.body.appendChild(img);


let input = document.createElement("input");

input.type = "file";
input.accept = "image/*";

document.body.appendChild(input);

input.onchange = function () {
    let file = input.files[0];

    if (!file) return;

    let reader = new FileReader();

    reader.onload = function () {
        let img = document.createElement("img");

        img.src = reader.result;
        img.style.width = "100%";
        img.style.height = "50vh";
        img.style.objectFit = "cover";

        document.body.appendChild(img);
    };

    reader.readAsDataURL(file);
};

let card = document.createElement("div");

card.style.width = "300px";
card.style.maxWidth = "90%";
card.style.margin = "20px auto";
card.style.padding = "20px";
card.style.borderRadius = "12px";
card.style.boxShadow = "0 5px 15px rgba(0,0,0,0.2)";
card.style.backgroundColor = "#333";
card.style.textAlign = "center";
card.style.boxSizing = "border-box";

document.body.appendChild(card);

let cardTitle = document.createElement("h2");

cardTitle.textContent = "JavaScript Rocks!";
cardTitle.style.color = "#ff9800";

card.appendChild(cardTitle);

let cardText = document.createElement("p");

cardText.textContent = "This card was created using JavaScript!";
cardText.style.color = "white";
cardText.style.fontSize = "1rem";
cardText.style.marginTop = "10px";

card.appendChild(cardText);


document.body.style.display = "flex";
document.body.style.flexDirection = "column";
document.body.style.alignItems = "center";
document.body.style.justifyContent = "center";
document.body.style.minHeight = "100vh";
document.body.style.fontFamily = "Arial, sans-serif";
document.body.style.margin = "0";