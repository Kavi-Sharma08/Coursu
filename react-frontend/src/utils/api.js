import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

export const getRecommendations = async (interest) => {
  try {
    const response = await api.post('/recommend', { interest });
    if (response.data && response.data.courses) {
      return response.data.courses;
    }
    return [];
  } catch (error) {
    console.error('API Error in getRecommendations:', error);
    if (error.response && error.response.data && error.response.data.error) {
      throw new Error(error.response.data.error);
    }
    throw new Error('An error occurred while fetching recommendations.');
  }
};

export const getCategories = async () => {
  try {
    const response = await api.get('/categories', { timeout: 10000 });
    return response.data;
  } catch (error) {
    console.error('API Error in getCategories:', error);
    throw new Error('An error occurred while fetching categories.');
  }
};

export const checkHealth = async () => {
  try {
    const response = await api.get('/health', { timeout: 5000 });
    return response.data.status || 'unknown';
  } catch (error) {
    console.error('API Error in checkHealth:', error);
    throw new Error(error.message);
  }
};

export default api;
