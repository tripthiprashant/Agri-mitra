import { useState, useEffect } from 'react';
import { getCrops, createCropAdvisory } from '../services/api';
import { Loader, CheckCircle, AlertCircle } from 'lucide-react';

const CropAdvisory = () => {
  const [crops, setCrops] = useState([]);
  const [formData, setFormData] = useState({
    crop_name: '',
    soil_type: '',
    location: '',
    season: ''
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const soilTypes = ['Clay', 'Loamy', 'Sandy', 'Clay Loam', 'Sandy Loam', 'Black Soil'];
  const seasons = ['Kharif', 'Rabi', 'Summer', 'Year-round'];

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
    setResult(null);

    try {
      const response = await createCropAdvisory(formData);
      setResult(response);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to get crop advisory');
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
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Crop Advisory System</h1>
        <p className="text-gray-600">Get personalized crop recommendations based on your conditions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Form */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Enter Your Details</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="label">Select Crop</label>
              <select
                name="crop_name"
                value={formData.crop_name}
                onChange={handleChange}
                className="input-field"
                required
              >
                <option value="">Choose a crop</option>
                {crops.map((crop) => (
                  <option key={crop.id} value={crop.name}>
                    {crop.name} ({crop.scientific_name})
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
                <option value="">Select soil type</option>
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
                placeholder="Enter your location"
                required
              />
            </div>

            <div>
              <label className="label">Season</label>
              <select
                name="season"
                value={formData.season}
                onChange={handleChange}
                className="input-field"
                required
              >
                <option value="">Select season</option>
                {seasons.map((season) => (
                  <option key={season} value={season}>
                    {season}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center"
            >
              {loading ? (
                <>
                  <Loader className="animate-spin h-5 w-5 mr-2" />
                  Generating Advisory...
                </>
              ) : (
                'Get Crop Advisory'
              )}
            </button>
          </form>
        </div>

        {/* Results */}
        <div>
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4 flex items-start">
              <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 mr-3 flex-shrink-0" />
              <p className="text-red-800">{error}</p>
            </div>
          )}

          {result && (
            <div className="card">
              <div className="flex items-center mb-4">
                <CheckCircle className="h-6 w-6 text-green-600 mr-2" />
                <h2 className="text-xl font-bold text-gray-900">Advisory Generated</h2>
              </div>
              
              <div className="mb-4 p-4 bg-primary-50 rounded-lg">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Crop:</span>
                    <p className="text-gray-900">{result.crop_name}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Soil:</span>
                    <p className="text-gray-900">{result.soil_type}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Location:</span>
                    <p className="text-gray-900">{result.location}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Season:</span>
                    <p className="text-gray-900">{result.season}</p>
                  </div>
                </div>
              </div>

              <div className="prose max-w-none">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Recommendation:</h3>
                <div className="text-gray-700 whitespace-pre-wrap bg-gray-50 p-4 rounded-lg">
                  {result.recommendation}
                </div>
              </div>
            </div>
          )}

          {!result && !error && (
            <div className="card bg-gray-50 text-center py-12">
              <p className="text-gray-500">Fill the form to get your crop advisory</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CropAdvisory;
