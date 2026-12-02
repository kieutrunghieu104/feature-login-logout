import { refreshTokenAPI } from "./httpClient";

const setupInterceptors = (httpClient) => {
  let refreshPromise = null;
  // Request Interceptors
  httpClient.interceptors.request.use(
    config => {
      const accessToken = localStorage.getItem("accessToken");
      if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
      }
      return config;
    },
    error => Promise.reject(error),
  );
  // Response Interceptors
  httpClient.interceptors.response.use(
    response => {
      return response.data
    },
    async error => {
      const originalRequest = error.config;
      if (error.response?.status !== 401 || !originalRequest || originalRequest._retry) {
        if (error.response) {
          return Promise.reject(error.response.data);
        }
        return Promise.reject({
          message: error.request ? "Kết nối đến máy chủ thất bại" : "Lỗi trong quá trình tạo request",
        })
      }
      originalRequest._retry = true;
      try {
        // if ()
      } catch (error) {

      }
    },
  );
};

export default setupInterceptors;