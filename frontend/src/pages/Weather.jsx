import { useState } from 'react';
import { getWeather } from '../services/api';
import { Cloud, Droplets, Thermometer, Wind, Loader, AlertCircle, Search } from 'lucide-react';

const Weather = () => {
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(false);
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!location.trim()) {
      setError('Please enter a location');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await getWeather(location);
      setWeatherData(data);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to fetch weather data');
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Weather Information</h1>
        <p className="text-gray-600">Get current weather conditions and farming advice</p>
        <p className="text-sm text-gray-500 mt-2">
          Note: This is a demo implementation with simulated weather data.
        </p>
      </div>

      {/* Search Form */}
      <div className="card mb-8">
        <form onSubmit={handleSubmit} className="flex gap-4">
          <div className="flex-1">
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Enter location (e.g., Mumbai, Delhi, Bangalore)"
              className="input-field"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="btn-primary flex items-center"
          >
            {loading ? (
              <>
                <Loader className="animate-spin h-5 w-5 mr-2" />
                Loading...
              </>
            ) : (
              <>
                <Search className="h-5 w-5 mr-2" />
                Get Weather
              </>
            )}
          </button>
        </form>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-start">
          <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 mr-3 flex-shrink-0" />
          <p className="text-red-800">{error}</p>
        </div>
      )}

      {/* Weather Data */}
      {weatherData && (
        <div className="space-y-6">
          {/* Main Weather Card */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{weatherData.location}</h2>
                <p className="text-gray-600">{weatherData.description}</p>
              </div>
              <Cloud className="h-16 w-16 text-blue-500" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Temperature */}
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-6">
                <div className="flex items-center mb-2">
                  <Thermometer className="h-6 w-6 text-orange-600 mr-2" />
                  <span className="text-sm font-medium text-gray-700">Temperature</span>
                </div>
                <p className="text-3xl font-bold text-orange-600">
                  {weatherData.temperature}°C
                </p>
              </div>

              {/* Humidity */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6">
                <div className="flex items-center mb-2">
                  <Droplets className="h-6 w-6 text-blue-600 mr-2" />
                  <span className="text-sm font-medium text-gray-700">Humidity</span>
                </div>
                <p className="text-3xl font-bold text-blue-600">
                  {weatherData.humidity}%
                </p>
              </div>

              {/* Rainfall */}
              <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-lg p-6">
                <div className="flex items-center mb-2">
                  <Cloud className="h-6 w-6 text-indigo-600 mr-2" />
                  <span className="text-sm font-medium text-gray-700">Rainfall</span>
                </div>
                <p className="text-3xl font-bold text-indigo-600">
                  {weatherData.rainfall} mm
                </p>
              </div>
            </div>
          </div>

          {/* Farming Advice */}
          {weatherData.advice && (
            <div className="card bg-primary-50">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Wind className="h-6 w-6 text-primary-600 mr-2" />
                Farming Advice
              </h3>
              <p className="text-gray-700 leading-relaxed">{weatherData.advice}</p>
            </div>
          )}

          {/* Additional Info */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Weather Impact on Farming</h3>
            <div className="space-y-3 text-gray-700">
              <div className="flex items-start">
                <span className="bg-primary-100 text-primary-800 text-xs font-medium px-2.5 py-0.5 rounded mr-3 mt-1">
                  Tip
                </span>
                <p>Monitor weather conditions daily for optimal farming decisions.</p>
              </div>
              <div className="flex items-start">
                <span className="bg-primary-100 text-primary-800 text-xs font-medium px-2.5 py-0.5 rounded mr-3 mt-1">
                  Tip
                </span>
                <p>Adjust irrigation schedules based on rainfall predictions.</p>
              </div>
              <div className="flex items-start">
                <span className="bg-primary-100 text-primary-800 text-xs font-medium px-2.5 py-0.5 rounded mr-3 mt-1">
                  Tip
                </span>
                <p>Plan spraying activities during favorable weather conditions.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!weatherData && !error && (
        <div className="card bg-gray-50 text-center py-12">
          <Cloud className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">Enter a location to get weather information</p>
        </div>
      )}
    </div>
  );
};

export default Weather;
