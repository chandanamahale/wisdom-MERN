function fetchdata() {
    let city = document.getElementById("cityinput").value;
    let apiKey = "1af5b30a14b3b5e506ab9d078bc5007f";

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
        .then(response => response.json())
        .then(data => {
         console.log(data);

            if (data.cod == 200) {
                document.getElementById("result").innerHTML = `
                    <h2>${data.name}</h2>
                    <p>Temperature: ${data.main.temp} °C</p>
                    <p>Humidity: ${data.main.humidity}%</p>
                    <p>Weather: ${data.weather[0].description}</p>
                `;
            } else
                 {
                document.getElementById("result").innerHTML = data.message;
            }
        })
        .catch(err => console.log(err))
        .finally(() => console.log("API called"));
}