import axios from "axios";

// Use the URL from .env (and fall back to localhost:5000 during local development)
const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000",
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosClient;
