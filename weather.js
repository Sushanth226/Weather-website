const form = document.querySelector(".input_city");
const city = document.querySelector("#city");
const temp = document.querySelector("#city_name");
const desc = document.querySelector("#description");
const icon = document.querySelector("#temperature");
const key = 'b1b95887481682f2b8580d9351a832c3';

form.addEventListener("submit", (e) => {
    e.preventDefault();
    display();
});

async function display() {
    const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city.value}&units=metric&appid=${key}`
    );

    const data = await response.json();
    console.log(data);

    if (data.cod != 200) {
        error("City Not Found");
        return;
    }

    const { name, weather, main } = data;
    const City_weather = weather[0];

    temp.textContent = name;
    desc.textContent = City_weather.description;
    icon.textContent = `${main.temp} °C`;
}

function error(message) {
    console.log(message);
    document.getElementById("weather_result").innerHTML = `<h2>${message}</h2>`;
}