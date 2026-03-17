import React, { useEffect, Suspense } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Loader from "./components/layouts/Loader";
import "./App.css";

// Lazy-loaded pages
const Chatpage = React.lazy(() => import("./Pages/Chatpage"));
const Signup = React.lazy(() =>
  import("./components/Authentication/Signup")
);
const Login = React.lazy(() =>
  import("./components/Authentication/Login")
);
const ForgotPassword = React.lazy(() =>
  import("./components/Authentication/ForgotPassword")
);

function App() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("userInfo"));

  useEffect(() => {
    if (!user && window.location.pathname === "/chats") {
      navigate("/", { replace: true });
    }
  }, [user, navigate]);

  return (
    <div className="App">
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/signup" element={<Signup />} />
          <Route path="/" element={<Login />} />
          <Route path="/forgot/password" element={<ForgotPassword />} />
          <Route path="/chats" element={<Chatpage />} />
        </Routes>
      </Suspense>
    </div>
  );
}

export default App;