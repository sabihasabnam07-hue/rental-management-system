// The single Axios instance: base URL, token header and error handling.
import axios from "axios";

export const TOKEN_KEY = "rental_token";

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000/api", timeout: 60000 });

// Request interceptor: attach the JWT
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Response interceptor: an expired token logs the user out
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && error.config?.headers?.Authorization)
      window.dispatchEvent(new Event("auth:expired"));
    return Promise.reject(error);
  }
);

export const unwrap = (response) => response.data.data;
export const errorMessage = (error) =>
  error.response?.data?.message || "Cannot reach the server. Check your connection and try again.";

export default api;
