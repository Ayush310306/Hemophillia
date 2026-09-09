// import axios from "axios";

// // const api = axios.create({
// //   baseURL: "http://localhost:5000/api",
// // });

// const baseURL =
//   window.location.hostname === "localhost"
//     ? "http://localhost:5000/api"
//     : `http://${window.location.hostname}:5000/api`;

// const api = axios.create({
//   baseURL,
// });
// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("authToken");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// export default api;

import axios from "axios";

const baseURL =
  window.location.hostname === "localhost"
    ? "http://localhost:5000/api"
    : `http://${window.location.hostname}:5000/api`;

const api = axios.create({
  baseURL,
});

// =====================================================
// AUTHENTICATION TOKEN
// =====================================================

api.interceptors.request.use((config) => {
  // Do NOT automatically overwrite an Authorization
  // header that was explicitly provided by a request.
  if (!config.headers.Authorization) {
    const token = localStorage.getItem("authToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  return config;
});

export default api;