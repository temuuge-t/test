"use client";

import { useEffect, useState } from "react";
import {
  getNASAWeatherData,
  fetchYearWeather,
} from "../services/nasaApiService";

export default function HomePage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadData() {
      if (!navigator.geolocation) {
        setError("Geolocation is not supported by your browser.");
        setLoading(false);
        return;
      }

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;

          try {
            // Fetch full-year data
            const fullYear = await fetchYearWeather(2025, latitude, longitude);
            console.log("Full year data loaded:", fullYear.length, "days");
            setData(fullYear);
          } catch (err) {
            console.error("Failed to fetch NASA data:", err);
            setError("Failed to fetch NASA data.");
          } finally {
            setLoading(false);
          }
        },
        (err) => {
          console.error("Geolocation error:", err);
          setError("Unable to retrieve your location.");
          setLoading(false);
        }
      );
    }

    loadData();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">NASA Weather Data (Full Year)</h1>
      <div className="space-y-6">
        {data.map((day) => (
          <div
            key={day.date}
            className="border rounded p-4 shadow-sm hover:shadow-md transition"
          >
            <p className="font-semibold mb-2">Date: {day.date}</p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
              <p>Temp: {day.temp_c}°C</p>
              <p>Temp Max: {day.temp_max_c}°C</p>
              <p>Temp Min: {day.temp_min_c}°C</p>
              <p>Wind: {day.wind_mps} m/s</p>
              <p>Wind Max: {day.wind_max_mps} m/s</p>
              <p>Wind Min: {day.wind_min_mps} m/s</p>
              <p>Pressure: {day.pressure_kpa} kPa</p>
              <p>Precipitation: {day.precip_mm} mm</p>
              <p>Humidity: {day.humidity_percent} %</p>
              <p>Specific Humidity: {day.specific_humidity}</p>
              <p>Dew Point: {day.dew_point_c}°C</p>
              <p>Solar Radiation: {day.solar_radiation_kwh} kWh/m²</p>
              <p>Longwave Radiation: {day.longwave_radiation_kwh} kWh/m²</p>
              <p>Clear Sky Solar: {day.clear_sky_solar_kwh} kWh/m²</p>
              <p>PAR Total: {day.par_total}</p>
              <p>Cloud Cover: {day.cloud_cover_percent} %</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
