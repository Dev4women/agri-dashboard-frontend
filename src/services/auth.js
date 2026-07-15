import axios from "axios";

const API_URL = "https://agri-dashboard-api.onrender.com/auth";

export const login = async (email, password) => {
  const response = await axios.post(`${API_URL}/login`, { email, password });
  const { token, email: userEmail, name } = response.data;
  localStorage.setItem("token", token);
  localStorage.setItem("email", userEmail);
  localStorage.setItem("name", name);
  return response.data;
};

export const register = async (email, password, name) => {
  const response = await axios.post(`${API_URL}/register`, { email, password, name });
  return response.data;
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("email");
  localStorage.removeItem("name");
};

export const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};

export const getUserName = () => {
  return localStorage.getItem("name");
};