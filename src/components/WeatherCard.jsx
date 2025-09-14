
const WeatherCard = ({ weather }) => (
  <div className="text-center animate-fade-in">
    <div className="flex justify-center items-center">
      <h2 className="text-3xl font-semibold text-gray-800">
        {weather.location.name}, {weather.location.country}
      </h2>
    </div>

    <p className="text-gray-600 mb-4 text-sm">{weather.location.localtime}</p>

    <div className="flex justify-center items-center my-4">
      <img 
        src={`https:${weather.current.condition.icon}`} 
        alt={weather.current.condition.text}
        className="w-28 h-28"
      />
    </div>

    <p className="text-6xl font-bold text-gray-800 mb-1">
      {Math.round(weather.current.temp_c)}°C
    </p>

    <p className="text-xl text-gray-700 capitalize font-medium mb-4">
      {weather.current.condition.text}
    </p>

    <div className="grid grid-cols-2 gap-4 mt-6 text-left">
      <div className="bg-white/40 p-4 rounded-lg">
        <p className="text-sm text-gray-600">Feels Like</p>
        <p className="font-semibold text-lg">{Math.round(weather.current.feelslike_c)}°C</p>
      </div>
      
      <div className="bg-white/40 p-4 rounded-lg">
        <p className="text-sm text-gray-600">Humidity</p>
        <p className="font-semibold text-lg">{weather.current.humidity}%</p>
      </div>
      
      <div className="bg-white/40 p-4 rounded-lg">
        <p className="text-sm text-gray-600">Wind</p>
        <p className="font-semibold text-lg">{weather.current.wind_kph} km/h</p>
      </div>
      
      <div className="bg-white/40 p-4 rounded-lg">
        <p className="text-sm text-gray-600">Pressure</p>
        <p className="font-semibold text-lg">{weather.current.pressure_mb} hPa</p>
      </div>
    </div>
  </div>
);

export default WeatherCard;