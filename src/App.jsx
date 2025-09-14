import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SearchForm from "./components/SearchForm";
import WeatherCard from "./components/WeatherCard";

const WeatherApp = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const apiKey = "91dce988b40040c892d113619252407";

  const getWeather = async (cityName) => {
    if (!cityName.trim()) {
      setError("Please enter a city.");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(cityName)}&aqi=no`;


    try {
      const res = await fetch(url);
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error.message || "City not found");
      }
      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setError("Could not fetch weather data. " + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getWeather("Patna");
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    getWeather(city);
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-cover bg-center font-sans"
      style={{
        backgroundImage:
          "url('/img/bg.jpg')",
      }}
    >
      <div className="flex flex-col flex-grow bg-black/40">
        <Header />

        <main className="flex-grow container mx-auto flex items-center justify-center p-4">
          <div className="bg-white/60 backdrop-blur-md rounded-xl shadow-2xl p-6 w-full max-w-md">
            <SearchForm city={city} setCity={setCity} handleSubmit={handleSubmit}/>

            {weather && !loading && <WeatherCard weather={weather} />}
          </div>
        </main>
       <Footer />
      </div>
    </div>
  );
};

export default WeatherApp;