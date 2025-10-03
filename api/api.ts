import { getIdToken } from "@/lib/auth";
import axios from "axios";

const API_VERSION = "v1";

const api = axios.create({
  // baseURL: `https://api.jarvis.instafarms.in/${API_VERSION}`,
  // baseURL: `http://192.168.43.125:3000/${API_VERSION}`,
  // baseURL: `https://api-jarvis-v2.instafarms.in/${API_VERSION}`,// new dev URL
  baseURL: `http://172.16.14.52:3000/${API_VERSION}`,
  method: "POST",
  // BACK TO FIREBASE AUTH BEGIN
  // withCredentials: true, // Enable cookies like web version
  // timeout: 10000, // Add timeout
  // headers: {
  //   'Content-Type': 'application/json',
  // },
  // BACK TO FIREBASE AUTH END
  timeout: 10000, // Add timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  // Skip authentication for simple-login endpoint
  if (config.url?.includes('/simple-login')) {
    // console.log("Skipping auth for simple-login endpoint");
    return config;
  }
  
  // BACK TO FIREBASE AUTH BEGIN
  // // For simple auth, we rely on cookies set by /simple-login endpoint
  // // No need to add Authorization header, backend will check cookies
  // // console.log("Using cookie-based authentication for app");
  // return config;
  // BACK TO FIREBASE AUTH END
  
  // FIREBASE_AUTH_APP_BEGIN
  return getIdToken().then((accessToken) => {
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    } else {
      console.log("Request sent without Authorization header...");
    }
    return config;
  });
  // FIREBASE_AUTH_APP_END
});

api.interceptors.response.use((res) => {
  console.log(`[${res.config.method}] `, res.config.url, " ", res.status);
  // Remove the JSON response error for now
  return res;
});

function handleError(error: any): string {
  // console.log("Error", error.message, error.stack);
  if (error.response) {
    // The request was made and the server responded with a status code
    if (error.response.data.error) return error.response.data.error as string;
    else return error.response.data.toString();
  } else if (error.request) {
    // The request was made but no response was received
    // `error.request` is an instance of XMLHttpRequest in the browser and an instance of
    // http.ClientRequest in node.js
    return "Network issue.";
  }
  return error.toString();
}

export { api, handleError };
