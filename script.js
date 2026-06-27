const apiKey = "89827f85ccc457d57afdfd19ffb04a79";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const weatherCard = document.getElementById("weatherCard");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (city == "") {
        alert("Please enter a city name");
        return;
    }

    getWeather(city);
});

cityInput.addEventListener("keypress", function (e) {
    if (e.key == "Enter") {
        searchBtn.click();
    }
});

async function getWeather(city) {

    loading.classList.remove("hidden");
    weatherCard.classList.add("hidden");
    error.classList.add("hidden");

    try {

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        const response = await fetch(url);

        if (!response.ok) {
            const err = await response.json();
            console.log(err);
            throw new Error(err.message);
        }
        const data = await response.json();

        displayWeather(data);

    } catch (err) {

        loading.classList.add("hidden");
        error.classList.remove("hidden");

        console.log(err);

        error.innerText = err.message;

    }

}

function displayWeather(data) {

    loading.classList.add("hidden");
    weatherCard.classList.remove("hidden");

    document.getElementById("cityName").innerText =
        data.name;

    document.getElementById("country").innerText =
        data.sys.country;

    document.getElementById("temperature").innerText =
        Math.round(data.main.temp) + "°C";

    document.getElementById("description").innerText =
        data.weather[0].description;

    document.getElementById("feelsLike").innerText =
        Math.round(data.main.feels_like) + "°C";

    document.getElementById("humidity").innerText =
        data.main.humidity + "%";

    document.getElementById("wind").innerText =
        data.wind.speed + " m/s";

    document.getElementById("pressure").innerText =
        data.main.pressure + " hPa";

    document.getElementById("weatherIcon").src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

    document.getElementById("sunrise").innerText =
        convertTime(data.sys.sunrise);

    document.getElementById("sunset").innerText =
        convertTime(data.sys.sunset);

    changeBackground(data.weather[0].main);

}

function convertTime(unixTime) {

    const date = new Date(unixTime * 1000);

    return date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });

}

function changeBackground(weather) {

    const bg = document.querySelector(".background");

    switch (weather.toLowerCase()) {

        case "clear":
            bg.style.background =
                "linear-gradient(135deg,#56CCF2,#2F80ED)";
            break;

        case "clouds":
            bg.style.background =
                "linear-gradient(135deg,#757F9A,#D7DDE8)";
            break;

        case "rain":
        case "drizzle":
            bg.style.background =
                "linear-gradient(135deg,#314755,#26a0da)";
            break;

        case "thunderstorm":
            bg.style.background =
                "linear-gradient(135deg,#232526,#414345)";
            break;

        case "snow":
            bg.style.background =
                "linear-gradient(135deg,#E6DADA,#274046)";
            break;

        case "mist":
        case "fog":
        case "haze":
            bg.style.background =
                "linear-gradient(135deg,#606c88,#3f4c6b)";
            break;

        default:
            bg.style.background =
                "linear-gradient(135deg,#0f2027,#203a43,#2c5364)";
    }

}

// Default Weather on Load
getWeather("Hyderabad");