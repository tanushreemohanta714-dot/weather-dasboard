async function getWeather() {

    const city =
    document.getElementById("city").value;

    if(city === "") {

        alert("Please enter city name");
        return;
    }

    const url =
    "https://wttr.in/${city}?format=j1";

    try {

        const response =
        await fetch(url);

        const data =
        await response.json();

        document.getElementById("cityName").innerText =
        city;

        document.getElementById("temperature").innerText =
        "Temperature: " +
        data.current_condition[0].temp_C +
        " °C";

        document.getElementById("humidity").innerText =
        "Humidity: " +
        data.current_condition[0].humidity +
        "%";

        document.getElementById("wind").innerText =
        "Wind Speed: " +
        data.current_condition[0].windspeedKmph +
        " km/h";

        document.getElementById("description").innerText =
        "Weather: " +
        data.current_condition[0].weatherDesc[0].value;

    }

    catch(error) {

        alert("Something went wrong");
    }
}