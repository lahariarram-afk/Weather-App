async function main() {
    try{
    let city = document.getElementById("city").value;
    if (!city) {
      alert("Please enter a city");
      return;
    }
    let weather = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&APPID=171e97242c9b52994b1924b718af4b85&units=metric`);
    let data = await weather.json();
    
    document.getElementById('cityname').innerText=city;
    document.getElementById('temp2').innerText=data.main.temp;
    document.getElementById('temp').innerText=data.main.temp;
    document.getElementById('min_temp').innerText=data.main.temp_min;
    document.getElementById('max_temp').innerText=data.main.temp_max;
    document.getElementById('humidity2').innerText=data.main.humidity;
    document.getElementById('humidity').innerText=data.main.humidity;
    document.getElementById('feels_like').innerText=data.main.feels_like;
    document.getElementById('wind_speed2').innerText=data.wind.speed;
    document.getElementById('wind_degrees').innerText=data.wind.deg;
    document.getElementById('wind_speed').innerText=data.wind.speed;
    document.getElementById('sunrise').innerText=new Date(
      data.sys.sunrise * 1000
    ).toLocaleTimeString();
    document.getElementById('sunset').innerText=new Date(
      data.sys.sunset * 1000
    ).toLocaleTimeString();
    } catch (err) {
    console.error(err);
    alert("City not found");
  }
}

document.getElementById("submit").addEventListener("click", (e) => {
  e.preventDefault();
  main();
});


async function getWeatherForCity(city) {
  try {
    let res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=171e97242c9b52994b1924b718af4b85&units=metric`
    );

    let data = await res.json();

    document.getElementById(`${city}_feels_like`).innerText =
      data.main.feels_like;
    document.getElementById(`${city}_humidity`).innerText =
      data.main.humidity;
    document.getElementById(`${city}_max_temp`).innerText =
      data.main.temp_max;
    document.getElementById(`${city}_min_temp`).innerText =
      data.main.temp_min;
    document.getElementById(`${city}_sunrise`).innerText =
      new Date(data.sys.sunrise * 1000).toLocaleTimeString();
    document.getElementById(`${city}_sunset`).innerText =
      new Date(data.sys.sunset * 1000).toLocaleTimeString();
    document.getElementById(`${city}_temp`).innerText =
      data.main.temp;
    document.getElementById(`${city}_wind_degree`).innerText =
      data.wind.deg;
    document.getElementById(`${city}_wind_speed`).innerText =
      data.wind.speed;
  } catch (err) {
    console.error(city + " weather error", err);
  }
}

getWeatherForCity("Shanghai");
getWeatherForCity("Boston");
getWeatherForCity("Lucknow");
getWeatherForCity("Kolkata");
