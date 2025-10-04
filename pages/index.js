import { useEffect, useState } from "react";

export default function HomePage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const res = await fetch("/api/nasa-weather?lat=47.92&lon=106.92");
      const json = await res.json();
      setData(json);
      console.log("Data fetched in component:", json);
    }
    fetchData();
  }, []);

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">NASA Weather Data</h1>
      {data ? (
        <>
          <h2 className="text-xl">Temperature</h2>
          <div className="grid grid-cols-4 gap-4">
            {data.temperature.map((d) => (
              <div className="mb-6 border" key={d.date}>
                <p key={d.date}>
                  Temps {d.date}: {d.value} {d.unit}
                </p>
              </div>
            ))}
            {data.windSpeed.map((d) => (
              <div className="mb-6 border" key={d.date}>
                <p key={d.date}>
                  Wind Speed {d.date}: {d.value} {d.unit}
                </p>
              </div>
            ))}
          </div>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </main>
  );
}