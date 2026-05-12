import axios from "axios";

// const api = axios.create({
//   baseURL: "http://localhost:5000/api",
// });

const baseURL =
  window.location.hostname === "localhost"
    ? "http://localhost:5000/api"
    : `http://${window.location.hostname}:5000/api`;

const api = axios.create({
  baseURL,
});
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;

