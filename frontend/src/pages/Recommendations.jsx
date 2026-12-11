import { useState, useEffect } from 'react';
import { getCrops, getRecommendations } from '../services/api';
import { Loader, CheckCircle, AlertCircle, Leaf } from 'lucide-react';

const Recommendations = () => {
  const [crops, setCrops] = useState([]);
  const [formData, setFormData] = useState({
    crop_name: '',
    soil_type: '',
    location: ''
  });
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState(null);
  const [error, setError] = useState(null);

  const soilTypes = ['Clay', 'Loamy', 'Sandy', 'Clay Loam', 'Sandy Loam', 'Black Soil'];

  useEffect(() => {
    fetchCrops();
  }, []);

  const fetchCrops = async () => {
    try {
      const data = await getCrops();
      setCrops(data);
    } catch (err) {
      console.error('Error fetching crops:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const data = await getRecommendations(
        formData.crop_name,
        formData.soil_type,
        formData.location
      );
      setRecommendations(data);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to get recommendations');
      setRecommendations(null);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Farming Recommendations</h1>
        <p className="text-gray-600">Get expert guidance on fertilizers, irrigation, and crop management</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="card lg:col-span-1">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Enter Details</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="label">Crop</label>
              <select
                name="crop_name"
                value={formData.crop_name}
                onChange={handleChange}
                className="input-field"
                required
              >
                <option value="">Select crop</option>
                {crops.map((crop) => (
                  <option key={crop.id} value={crop.name}>
                    {crop.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="label">Soil Type</label>
              <select
                name="soil_type"
                value={formData.soil_type}
                onChange={handleChange}
                className="input-field"
                required
              >
                <option value="">Select soil</option>
                {soilTypes.map((soil) => (
                  <option key={soil} value={soil}>
                    {soil}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="label">Location</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="input-field"
                placeholder="Your location"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center"
            >
              {loading ? (
                <>
                  <Loader className="animate-spin h-5 w-5 mr-2" />
                  Loading...
                </>
              ) : (
                'Get Recommendations'
              )}
            </button>
          </form>
        </div>

        {/* Results */}
        <div className="lg:col-span-2">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4 flex items-start">
              <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 mr-3 flex-shrink-0" />
              <p className="text-red-800">{error}</p>
            </div>
          )}

          {recommendations && (
            <div className="space-y-6">
              {/* Header */}
              <div className="card bg-primary-50">
                <div className="flex items-center mb-2">
                  <CheckCircle className="h-6 w-6 text-primary-600 mr-2" />
                  <h2 className="text-xl font-bold text-gray-900">Recommendations for {recommendations.crop_name}</h2>
                </div>
                <p className="text-gray-600">Location: {recommendations.location}</p>
              </div>

              {/* Fertilizer */}
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                  <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded mr-2">
                    Fertilizer
                  </span>
                </h3>
                <p className="text-gray-700 bg-green-50 p-4 rounded-lg">{recommendations.fertilizer}</p>
              </div>

              {/* Irrigation */}
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                  <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded mr-2">
                    Irrigation
                  </span>
                </h3>
                <p className="text-gray-700 bg-blue-50 p-4 rounded-lg">{recommendations.irrigation}</p>
              </div>

              {/* Pest Control */}
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                  <span className="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded mr-2">
                    Pest Control
                  </span>
                </h3>
                <p className="text-gray-700 bg-red-50 p-4 rounded-lg">{recommendations.pest_control}</p>
              </div>

              {/* Best Practices */}
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                  <span className="bg-purple-100 text-purple-800 text-xs font-medium px-2.5 py-0.5 rounded mr-2">
                    Best Practices
                  </span>
                </h3>
                <ul className="space-y-2">
                  {recommendations.best_practices.map((practice, index) => (
                    <li key={index} className="flex items-start text-gray-700">
                      <Leaf className="h-5 w-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span>{practice}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Soil Advice */}
              <div className="card bg-earth-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Soil-Specific Advice</h3>
                <p className="text-gray-700">{recommendations.soil_advice}</p>
              </div>
            </div>
          )}

          {!recommendations && !error && (
            <div className="card bg-gray-50 text-center py-12">
              <p className="text-gray-500">Fill the form to get farming recommendations</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Recommendations;
