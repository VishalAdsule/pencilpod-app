import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL;

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem("accessToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (__DEV__) {
      console.log(
        `➡️ [API REQUEST] ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`,
        "\nHeaders:",
        config.headers,
        "\nParams:",
        config.params,
        "\nBody:",
        config.data,
      );
    }
    return config;
  },
  (error) => {
    if (__DEV__) console.log("❌ [API REQUEST ERROR]", error);
    return Promise.reject(error);
  },
);

axiosInstance.interceptors.response.use(
  (response) => {
    if (__DEV__) {
      console.log(
        `✅ [API RESPONSE] ${response.config.method?.toUpperCase()} ${response.config.url}`,
        "\nStatus:",
        response.status,
        "\nData:",
        response.data,
      );
    }
    return response;
  },
  async (error) => {
    if (__DEV__) {
      console.log(
        `⛔ [API ERROR] ${error.config?.method?.toUpperCase()} ${error.config?.url}`,
        "\nStatus:",
        error.response?.status,
        "\nData:",
        error.response?.data,
        "\nMessage:",
        error.message,
      );
    }

    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
    }

    return Promise.reject(error);
  },
);

export default axiosInstance;
