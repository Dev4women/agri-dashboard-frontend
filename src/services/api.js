import axios from "axios";

const API_URL = "https://agri-dashboard-api.onrender.com";

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Parcelles
export const getParcelles = () => api.get("/parcelles");
export const getParcelle = (id) => api.get(`/parcelles/${id}`);
export const createParcelle = (data) => api.post("/parcelles", data);
export const updateParcelle = (id, data) => api.put(`/parcelles/${id}`, data);
export const deleteParcelle = (id) => api.delete(`/parcelles/${id}`);

// Météo
export const getWeather = (wilaya) => api.get(`/weather/${wilaya}`);

// IA
export const getRecommandation = (data) => api.post("/ai/recommandation", data);

export default api;