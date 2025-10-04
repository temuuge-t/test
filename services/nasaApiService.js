// services/nasaApiService.js

const NASA_API_BASE = "https://power.larc.nasa.gov/api/temporal/daily/point";

export async function getNASAWeatherData(
    lat = 47.92,
    lon = 106.92,
    startDate,
    endDate
) {
    try {
        if (!startDate || !endDate) {
            const today = new Date();
            const end = today.toISOString().slice(0, 10).replace(/-/g, "");
            const start = new Date(today.setDate(today.getDate() - 30))
                .toISOString()
                .slice(0, 10)
                .replace(/-/g, "");
            startDate = start;
            endDate = end;
        }

        const parameters = "T2M,PRECTOT,WS10M";
        const url = `${NASA_API_BASE}?parameters=${parameters}&community=RE&longitude=${lon}&latitude=${lat}&start=${startDate}&end=${endDate}&format=JSON`;

        const res = await fetch(url);
        if (!res.ok) throw new Error(`NASA API error: ${res.status}`);

        const data = await res.json();
        if (!data.properties || !data.properties.parameter) return getSampleData();

        return transformNASAData(data);
    } catch (err) {
        console.error("NASA API fetch failed:", err);
        return getSampleData();
    }
}

function transformNASAData(nasaData) {
    console.log(nasaData)
    const parameters = nasaData.properties.parameter;
    return {
        temperature: parameters.T2M
            ? Object.entries(parameters.T2M).map(([date, value]) => ({
                date,
                value,
                unit: "°C",
            }))
            : [],
        precipitation: parameters.PRECTOT
            ? Object.entries(parameters.PRECTOT).map(([date, value]) => ({
                date,
                value,
                unit: "mm",
            }))
            : [],
        windSpeed: parameters.WS10M
            ? Object.entries(parameters.WS10M).map(([date, value]) => ({
                date,
                value,
                unit: "m/s",
            }))
            : [],
    };
}

function getSampleData() {
    return {
        temperature: [
            { date: "20250101", value: 5, unit: "°C" },
            { date: "20250102", value: 6, unit: "°C" },
        ],
        precipitation: [
            { date: "20250101", value: 2, unit: "mm" },
            { date: "20250102", value: 0, unit: "mm" },
        ],
        windSpeed: [
            { date: "20250101", value: 3, unit: "m/s" },
            { date: "20250102", value: 4, unit: "m/s" },
        ],
    };
}