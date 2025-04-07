import axios from 'axios';
const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8000/api';

export const login = async (email, password) => {
  const response = await axios.post(`${API_URL}/auth/login/`, { email, password });
  return response.data;
};

export const register = async (userData) => {
  const response = await axios.post(`${API_URL}/auth/register/`, {
    email: userData.email,
    username: userData.email, // Using email as username
    password: userData.password
  });
  return response.data;
};

export const verifyToken = async (token) => {
  const response = await axios.get(`${API_URL}/auth/verify/`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};
