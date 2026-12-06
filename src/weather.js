export default async function (location) {
    try {
        const { place = null, coords = null } = location;

        const endpoint =
            "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/";

        // prioritize coords > place
        if (coords != null) {
            coords.forEach((coord) => {
                if (isNaN(coord)) throw new Error("Invalid coordinate values");
            });
        }

        const queryLocation =
            coords !== null ? `${coords[0]},${coords[1]}` : place;
        const query = `${encodeURIComponent(queryLocation)}?unitGroup=us&contentType=json`;
        const url = endpoint + query;

        const response = await fetch(url);
        if (!response.ok) throw new Error(response.message);

        const data = await response.json();

        return {
            temp: data.currentConditions.temp,
            conditions: data.currentConditions.conditions,
            icon: data.currentConditions.icon,
        };
    } catch (error) {
        console.error(error);
    }
}
