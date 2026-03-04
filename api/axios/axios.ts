// import axios from "axios";
// import { Cookies } from "react-cookie";

// const adminUrl = `http://localhost:4000`;
// export const baseURL = adminUrl;
// const cookie = new Cookies();
// const AxiosInstance = axios.create({
//   baseURL,
// });

// // ✅ REQUEST INTERCEPTOR (Access Token attach)
// AxiosInstance.interceptors.request.use(
//   function (config: any) {
//     const token = cookie.get("token");
//     console.log(token, "token");
//     if (token) {
//       config.headers = config.headers || {};
//       config.headers["x-access-token"] = token;
//     }
//     return config;
//   },
//   function (error) {
//     return Promise.reject(error);
//   }
// );




// export default AxiosInstance;


import axios from "axios";
import { Cookies } from "react-cookie";

export const BaseURL = "http://localhost:4000";


export const AxiosInstance = axios.create({
  baseURL: BaseURL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});
AxiosInstance.interceptors.request.use(
  function (config) {
    const cookie = new Cookies();
    const token = cookie.get("token"); 
    if (token) {
      config.headers["x-access-token"] = token; 
    }
    return config;
  },
  function (error) {
    return Promise.reject(error);
  },
);
AxiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (
      error.response &&
      error.response.status === 403 &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      try {
        const response = await AxiosInstance.post("/refresh-token");

        const newAccessToken = response.data.token;

        const cookies = new Cookies();
        cookies.set("token", newAccessToken, { path: "/" });

        originalRequest.headers["x-access-token"] = newAccessToken;

        return AxiosInstance(originalRequest);
      } catch (refreshError) {
        console.log("Refresh failed. Login again.");
      }
    }

    return Promise.reject(error);
  },
);
export default AxiosInstance;
