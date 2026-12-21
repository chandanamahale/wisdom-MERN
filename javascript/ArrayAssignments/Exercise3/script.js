let cars = ["Audi", "BMW", "Toyota", "Honda", "Mercedes"];
let input = document.getElementById("input");
let result = document.getElementById("result");
document.getElementById("array").textContent = cars.join(", ");
function search() {
    let value = input.value.trim().toLowerCase();
    let matches = cars.filter(car => car.toLowerCase() === value);
    result.textContent = "";
    if (matches.length === 0) {
        result.textContent = "No matches found";
    } else {
        matches.forEach(function(car) {
            let span = document.createElement("span");
            span.className = "match";
            span.textContent = car;
            result.appendChild(span);
        });
    }
}