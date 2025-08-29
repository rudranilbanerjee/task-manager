import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'http://localhost:3000/api', // Base URL for all API calls
  headers: {
    'Content-Type': 'application/json',
  },
  // You can add interceptors here if needed
});

export default axiosInstance;
