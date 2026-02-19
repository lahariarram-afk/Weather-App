async function main() {
    let city = document.getElementById("cname").value;
    let weather = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=hyderabad&APPID=171e97242c9b52994b1924b718af4b85&units=metric`);
    let data = await weather.json();
    let p = document.getElementById("temp");
    p.innerText = `Temperature:${data.main.temp}°C`;
    let m = document.getElementById("min_temp");
    m.innerText = `Min temp:${data.main.temp_min}`;

}

/*let weatherbtn = document.getElementById("weatherbtn");
weatherbtn.addEventListener("click", () => {
    main();
});*/
main();
