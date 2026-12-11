export default async function (location) {
    try {
        const endpoint =
            "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/";

        const query = `${encodeURIComponent(location)}?unitGroup=us&contentType=json`;
        const url = endpoint + query;

        const response = await fetch(url);
        if (!response.ok) throw new Error(response.message);

        const data = await response.json();

        return {
            temp: data.currentConditions.temp,
            conditions: data.currentConditions.conditions,
            icon: data.currentConditions.icon,
            address: data.resolvedAddress,
        };
    } catch (error) {
        throw new Error("Failed to fetch data", { cause: error });
    }
}
