import getWeatherData from "./weather.js";

function geoError() {
    alert("Location services unavailable");
}

if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(function success(position) {
        getWeatherData({
            coords: [position.coords.latitude, position.coords.longitude],
        }).then(console.log);
    }, geoError);
} else {
    geoError();
}

const form = document.querySelector("form");
form.addEventListener("submit", (e) => {
    const formData = new FormData(form);
    const formLocation = formData.get("location");
    const location = {};
    if (formLocation.includes(",")) {
        location.coords = formLocation.split(",");
    } else location.place = formLocation;
    getWeatherData(location).then(console.log);

    e.preventDefault();
});
