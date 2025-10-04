"use client"; // needed for client-side hooks

import { useEffect, useState } from "react";

export default function HomePage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Check if geolocation is supported
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      setLoading(false);
      return;
    }

    // Get user location
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          const res = await fetch(
            `/api/nasa-weather?lat=${latitude}&lon=${longitude}`
          );
          const json = await res.json();
          console.log("NASA Weather Data for user location:", json);
          console.log("User location:", { latitude, longitude });
          setData(json);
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
  }, []);

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">NASA Weather Data</h1>
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {data && (
        <div className="space-y-8">
          <div className="space-y-4">
            <p className="text-xl">Temperatures:</p>
            <div className="grid grid-cols-3 gap-4">
              {data.temperature.map((d) => (
                <div key={d.date} className="border p-2 rounded">
                  <p>Date: {d.date}
                  </p>
                  <p>Temperature: {d.value}{d.unit}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <p className="text-xl">Wind Speeds:</p>
            <div className="grid grid-cols-3 gap-4">
              {data.windSpeed.map((d) => (
                <div key={d.date} className="border p-2 rounded">
                  <p>Date: {d.date}
                  </p>
                  <p>Wind Speeds: {d.value}{d.unit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>


      )}
    </main>
  );
}