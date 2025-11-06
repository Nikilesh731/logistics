import axios from "axios";

const API = axios.create({
  baseURL: "https://webdevex9.onrender.com/api",
});

// Add token to requests if available
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ✅ Register User
export const register = (userData) =>
  API.post("/auth/register", userData);

// ✅ Login User
export const login = (userData) =>
  API.post("/auth/login", userData);

export default API;
