import axios from "axios";

const BASE_URL_wins = "https://api.fullstackweb.ir/users";

export const httpReq = axios.create({
  baseURL: BASE_URL_wins,
  headers: {
    "Content-Type": "application/json",
  },
});

export const httpInterceptedServives = axios.create({
  baseURL: BASE_URL_wins,
  headers: {
    "Content-Type": "application/json",
  },
});

httpInterceptedServives.interceptors.request.use(
  (config) => {
    // Add the token to the request headers
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    // Handle request errors here
    return Promise.reject(error);
  }
);

httpInterceptedServives.interceptors.response.use(
  (response) => {
    // Handle successful responses here
    return response;
  },
  (error) => {
    // Handle response errors here
    return Promise.reject(error);
  }
);