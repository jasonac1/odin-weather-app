export default function () {
    // Source - https://stackoverflow.com/a/71964580
    // Posted by Manngo, modified by community. See post 'Timeline' for change history
    // Retrieved 2026-11-11, License - CC BY-SA 4.0

    /*  createElementFromSelector(selector)
    ================================================
    Usage: element#id.class@attribute=value
    ================================================ */

    function createElementFromSelector(selector) {
        const pattern = /^(.*?)(?:#(.*?))?(?:\.(.*?))?(?:@(.*?)(?:=(.*?))?)?$/;
        const matches = selector.match(pattern);
        const element = document.createElement(matches[1] || "div");
        if (matches[2]) element.id = matches[2];
        if (matches[3]) element.className = matches[3];
        if (matches[4]) element.setAttribute(matches[4], matches[5] || "");
        return element;
    }

    let unit = "C";

    function setUnit(u) {
        unit = u;
    }

    function displayWeatherCard(weatherData) {
        const weatherCardDiv = createElementFromSelector(".weather-card");

        const weatherSearchForm = createElementFromSelector("form@action=#");
        const FormControlLocationDiv =
            createElementFromSelector(".form-control");
        const FormControlLocationLabel =
            createElementFromSelector("label@for=location");

        const FormControlLocationInput = createElementFromSelector("input");
        FormControlLocationInput.type = "text";
        FormControlLocationInput.id = "location";
        FormControlLocationInput.name = "location";
        FormControlLocationInput.placeholder = "e.g: Jakarta or 30, 30";
        FormControlLocationInput.required = true;

        const getWeatherButton =
            createElementFromSelector("button@type=submit");
        getWeatherButton.textContent = "Search";
        const getCurrentLocationWeatherButton = createElementFromSelector(
            "button#here@type=button",
        );

        const weatherConditionDiv =
            createElementFromSelector(".weather-condition");

        const weatherConditionAddressH1 =
            createElementFromSelector("h1.address");
        weatherConditionAddressH1.textContent = !weatherData
            ? ""
            : weatherData.address;

        const weatherConditionIconDiv =
            createElementFromSelector(".condition-icon");

        try {
            if (weatherData) {
                import(`./icons/${weatherData.icon}.svg`).then((module) => {
                    weatherConditionIconDiv.style.backgroundImage = `url(${module.default})`;
                });
            }
        } catch {
            weatherConditionIconDiv.textContent = new Error(
                "Failed to load icon",
            );
        }

        const weatherConditionTempH2 = createElementFromSelector("h2.temp");

        const convertedTemps = !weatherData
            ? {}
            : {
                  C: ((weatherData.temp - 32) * 5) / 9,
                  F: weatherData.temp,
              };

        weatherConditionTempH2.textContent = !weatherData
            ? ""
            : `${convertedTemps[unit].toFixed(2)} °${unit}`;

        const weatherConditionConditionP =
            createElementFromSelector("p.condition");
        weatherConditionConditionP.textContent = !weatherData
            ? ""
            : weatherData.conditions;

        const toggleUnitButton =
            createElementFromSelector("button.toggle-unit");
        toggleUnitButton.textContent = `Toggle unit to °${unit === "C" ? "F" : "C"}`;

        toggleUnitButton.addEventListener("click", () => {
            setUnit(unit === "C" ? "F" : "C");
            displayWeatherCard(weatherData);
        });

        weatherCardDiv.appendChild(weatherSearchForm);
        weatherSearchForm.appendChild(FormControlLocationDiv);
        FormControlLocationDiv.appendChild(FormControlLocationLabel);
        FormControlLocationDiv.appendChild(FormControlLocationInput);
        weatherSearchForm.appendChild(getWeatherButton);
        weatherSearchForm.appendChild(getCurrentLocationWeatherButton);
        weatherCardDiv.appendChild(weatherConditionDiv);
        weatherConditionDiv.appendChild(weatherConditionAddressH1);
        weatherConditionDiv.appendChild(weatherConditionIconDiv);
        weatherConditionDiv.appendChild(weatherConditionTempH2);
        weatherConditionDiv.appendChild(weatherConditionConditionP);

        weatherCardDiv.appendChild(toggleUnitButton);

        document.querySelector("body").textContent = "";
        document.querySelector("body").appendChild(weatherCardDiv);
    }

    function displayError(error) {
        displayWeatherCard();
        const weatherConditionDiv =
            document.querySelector(".weather-condition");
        weatherConditionDiv.textContent = error;
    }

    function displayLoading() {
        displayWeatherCard();
        const weatherConditionDiv =
            document.querySelector(".weather-condition");
        weatherConditionDiv.classList.add("loading");
        import("./anims/loading.gif")
            .then((module) => {
                weatherConditionDiv.style.backgroundImage = `url(${module.default})`;
            })
            .catch(() => {
                weatherConditionDiv.textContent = new Error(
                    "Failed to load icon",
                );
            });
    }

    return { displayWeatherCard, displayError, displayLoading, setUnit };
}
