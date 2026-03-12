const url = "https://api.openweathermap.org/data/2.5/weather?";
const id = "ae1ea3e1744d1581445684eba48df9c0";
const lang = "en";
const units = "metric";
let cityName = document.querySelector('#name');
let img = document.querySelector('img');
let inpVal = document.querySelector('#cityinp');
let temperature = document.querySelector('#temperature');
let weatherImg = document.querySelector('#weather-icon');
let description = document.querySelector('#description');
let windSpeed = document.querySelector('#speed');
let spans = document.querySelectorAll('span');
const btn = document.querySelector('#btn');

btn.addEventListener('click', () => getWeather(inpVal.value));

async function getWeather(city) {
    if (!city) {
        return alert("Şəhər adı daxil edin!")
    };
    const query = `${url}q=${city}&appid=${id}&units=${units}&lang=${lang}`;
    try {
        const response = await fetch(query);
        if (!response.ok) {
            throw new Error("Şəhər tapılmadı")
        };
        const data = await response.json();
        showWeather(data);
    } catch (err) {
        console.error(err);
        alert(err.message);
    }
}

function showWeather(data) {
    cityName.textContent = data.name;
    temperature.textContent = `${Math.round(data.main.temp)}°C`;
    description.textContent = data.weather[0].description;
    windSpeed.textContent = data.wind.speed;
    const weatherType = data.weather[0].main;
    for(let i = 0; i < spans.length; i++) {
        spans[i].style.display = 'block';
    }
    if (weatherType === "Clear") {
        img.setAttribute('src', 'https://cdn4.iconfinder.com/data/icons/desert-flat/123/Sun__sunshine__weather__light_icon_-512.png')
        img.style.width = '200px';
        img.style.height = '200px';
        img.style.margin = 'auto';

    }
    else if (weatherType === "Clouds") {
        img.setAttribute('src', 'https://cdn-icons-png.flaticon.com/512/1850/1850730.png')
        img.style.width = '200px';
        img.style.height = '200px';
        img.style.margin = 'auto';
    }
    else if (weatherType === "Rain") {
        img.setAttribute('src', 'https://cdn2.iconfinder.com/data/icons/weather-flat-14/64/weather07-1024.png')
        img.style.width = '200px';
        img.style.height = '200px';
        img.style.margin = 'auto';
    }
    else if (weatherType === "Snow") {
        img.setAttribute('src', 'https://static.vecteezy.com/system/resources/previews/007/488/951/original/light-snow-color-icon-winter-snowy-weather-cloud-and-snowflake-weather-forecast-isolated-illustration-vector.jpg')
        img.style.width = '200px';
        img.style.height = '200px';
        img.style.margin = 'auto';
    }
}


