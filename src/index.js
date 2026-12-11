import getWeatherData from "./weather.js";
import DisplayController from "./display.js";
import "./styles.css";

(function appController() {
    const displayController = DisplayController();
    displayController.displayWeatherCard();

    const body = document.querySelector("body");
    body.addEventListener("submit", async (e) => {
        e.preventDefault();
        const form = e.target;
        if (e.target.matches("form")) {
            const formData = new FormData(form);
            const location = formData.get("location");
            try {
                displayController.displayLoading();
                const weatherData = await getWeatherData(location);
                displayController.displayWeatherCard(weatherData);
            } catch (error) {
                displayController.displayError(error);
            }
        }
    });

    body.addEventListener("click", (e) => {
        const getWeatherHereButton = e.target;
        if (!getWeatherHereButton.matches("#here")) {
            return;
        }

        try {
            if (!("geolocation" in navigator))
                throw new Error("Geolocation is unavailable to your browser");
        } catch (error) {
            displayController.displayError(error);
        }

        async function getCurrentPosition() {
            try {
                return await new Promise((resolve, reject) => {
                    navigator.geolocation.getCurrentPosition(
                        function success(position) {
                            resolve(position);
                        },
                        function fail() {
                            reject();
                        },
                    );
                });
            } catch (error) {
                throw new Error("Location services unavailable", {
                    cause: error,
                });
            }
        }

        (async () => {
            try {
                const position = await getCurrentPosition();
                displayController.displayLoading();
                const weatherData = await getWeatherData(
                    `${position.coords.latitude}, ${position.coords.longitude}`,
                );
                displayController.displayWeatherCard(weatherData);
            } catch (error) {
                displayController.displayError(error);
            }
        })();
    });
})();
