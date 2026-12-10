import getWeatherData from "./weather.js";
import "./styles.css";

function geoError() {
    alert("Location services unavailable");
}

const form = document.querySelector("form");
form.addEventListener("submit", (e) => {
    const formData = new FormData(form);
    const location = formData.get("location");
    getWeatherData(location).then(console.log);

    e.preventDefault();
});

const getWeatherHereButton = document.querySelector("#here");
getWeatherHereButton.addEventListener("click", () => {
    if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(function success(position) {
            getWeatherData(
                `${position.coords.latitude},${position.coords.longitude}`,
            ).then(console.log);
        }, geoError);
    } else {
        geoError();
    }
});
