import axios from "axios";

const baseURL = 'https://api.sysdc.uz/api/client';

const axiosClient = axios.create({
  baseURL,
  headers: {
    Accept: "application/json",
  },
});

// Interceptor: token va tilni qo'shish
axiosClient.interceptors.request.use((config) => {
  // Tokenni localStorage yoki contextdan oling
  const token = localStorage.getItem("token");
  const lang = localStorage.getItem("lang") || "ru";
  if (token) {
    config.headers["Authorization"] = `Bearer ${token}`;
  }
  config.headers["Accept-Language"] = lang;
  return config;
});

export default axiosClient;

