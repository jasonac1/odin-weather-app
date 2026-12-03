export default async function (location) {
    const { place = null, coords = null } = location;

    const endpoint =
        "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/";

    // prioritize coords > place
    const queryLocation = coords !== null ? `${coords[0]},${coords[1]}` : place;
    const query = `${encodeURIComponent(queryLocation)}?unitGroup=us&contentType=json`;
    const url = endpoint + query;

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(response.message);

        const data = await response.json();
        return data;
    } catch (error) {
        console.error(error);
    }
}
