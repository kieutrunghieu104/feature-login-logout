import { refreshTokenAPI } from "./httpClient";

const setupInterceptors = (httpClient) => {
  let refreshPromise = null;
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

  httpClient.interceptors.response.use(
    response => {
      return response.data
    },
    async error => {
      const originalRequest = error.config;
      if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;
        try {
          if (!refreshPromise) {
            refreshPromise = refreshTokenAPI()
              .then(res => {
                const { accessToken } = res.data;
                localStorage.setItem("accessToken", accessToken);
                return accessToken;
              })
              .finally(() => {
                refreshPromise = null;
              });
          }
        } catch 
      }
    },
  );
};

export default setupInterceptors;