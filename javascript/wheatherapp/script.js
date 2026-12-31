
function fetchdata() {

    let city = document.getElementById("cityinput").value.trim();
    let apiKey = "5fdb1d4c557792da901528ef47d53194";
    let result = document.getElementById("result");

  
    if (city === "") {
        result.innerHTML = `
            <div class="alert alert-warning">
                Please enter a city name!
            </div>
        `;
        return;
    }


    result.innerHTML = `
        <div class="spinner-border text-primary"></div>
        <p class="mt-2">Fetching weather...</p>
    `;

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`)

        .then(response => response.json())

        .then(data => {

            console.log(data);

            if (data.cod == 200) {

                result.innerHTML = `

                    <h2 class="fw-bold text-primary">
                        <i class="bi bi-geo-alt-fill"></i>
                        ${data.name}, ${data.sys.country}
                    </h2>

                    <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png"
                         alt="Weather Icon">

                    <h1 class="display-4 fw-bold text-dark">
                        ${Math.round(data.main.temp)}°C
                    </h1>

                    <p class="text-capitalize fs-5 text-secondary">
                        ${data.weather[0].description}
                    </p>

                    <div class="row g-2 mt-3">

                        <div class="col-6">
                            <div class="bg-primary-subtle rounded-3 p-3 h-100">

                                <i class="bi bi-droplet-fill fs-3 text-primary"></i>

                                <p class="mb-1">Humidity</p>

                                <h5 class="fw-bold">
                                    ${data.main.humidity}%
                                </h5>

                            </div>
                        </div>

                        <div class="col-6">
                            <div class="bg-info-subtle rounded-3 p-3 h-100">

                                <i class="bi bi-wind fs-3 text-info"></i>

                                <p class="mb-1">Wind Speed</p>

                                <h5 class="fw-bold">
                                    ${(data.wind.speed * 3.6).toFixed(1)} km/h
                                </h5>

                            </div>
                        </div>

                        <div class="col-6">
                            <div class="bg-warning-subtle rounded-3 p-3 h-100">

                                <i class="bi bi-thermometer-half fs-3 text-warning"></i>

                                <p class="mb-1">Feels Like</p>

                                <h5 class="fw-bold">
                                    ${data.main.feels_like}°C
                                </h5>

                            </div>
                        </div>

                        <div class="col-6">
                            <div class="bg-success-subtle rounded-3 p-3 h-100">

                                <i class="bi bi-speedometer2 fs-3 text-success"></i>

                                <p class="mb-1">Pressure</p>

                                <h5 class="fw-bold">
                                    ${data.main.pressure} hPa
                                </h5>

                            </div>
                        </div>

                    </div>
                `;

            } else {

                result.innerHTML = `
                    <div class="alert alert-danger">
                        Unable to get weather: ${data.cod}
                    </div>
                `;
            }
        })

        .catch(err => {

            console.log(err);

            result.innerHTML = `
                <div class="alert alert-danger">
                    Something went wrong. Please try again.
                </div>
            `;
        })

        .finally(() => console.log("API called"));
}
