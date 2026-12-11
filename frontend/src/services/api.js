import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

// Health check
export const checkHealth = async () => {
  const response = await api.get('/health');
  return response.data;
};

// Get all crops
export const getCrops = async () => {
  const response = await api.get('/crops');
  return response.data;
};

// Create crop advisory
export const createCropAdvisory = async (data) => {
  const response = await api.post('/crop-advisory', data);
  return response.data;
};

// Detect disease from image
export const detectDisease = async (imageFile) => {
  const formData = new FormData();
  formData.append('file', imageFile);
  
  const response = await api.post('/disease-detection', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

// Get weather information
export const getWeather = async (location) => {
  const response = await api.get('/weather', {
    params: { location }
  });
  return response.data;
};

// Get farming recommendations
export const getRecommendations = async (cropName, soilType, location) => {
  const response = await api.get('/recommendations', {
    params: {
      crop_name: cropName,
      soil_type: soilType,
      location: location
    }
  });
  return response.data;
};

export default api;
