import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import axios from "axios";

import App from "./App.jsx";
import ChatProvider from "./Context/ChatProvider.jsx";
import "./main.css";

// Send cookies with every request (needed for JWT auth via cookies)
axios.defaults.withCredentials = true;

// Add axios interceptor to handle 401 (session expired / user deleted)
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem("userInfo");
      window.location.href = "/";
    }
    return Promise.reject(error);
  }
);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <ChatProvider>
          <App />
        </ChatProvider>
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
);