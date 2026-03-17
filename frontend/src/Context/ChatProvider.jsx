import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const ChatContext = createContext(null);

const ChatProvider = ({ children }) => {
  const [selectedChat, setSelectedChat] = useState(null);
  const [user, setUser] = useState(null);
  const [notification, setNotification] = useState([]);
  const [chats, setChats] = useState([]);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");

  const navigate = useNavigate();
  const location = useLocation();

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  useEffect(() => {
    document.body.className = theme === "light" ? "light-mode" : "";
  }, [theme]);

  useEffect(() => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));

    if (!userInfo) {
      setUser(null);
      setSelectedChat(null);
      setChats([]);
      setNotification([]);
      
      const publicPaths = ["/", "/signup", "/forgot/password"];
      if (!publicPaths.includes(location.pathname)) {
        navigate("/", { replace: true });
      }
      return;
    }

    // Set global axios header for authenticated requests
    if (userInfo.token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${userInfo.token}`;
    }

    if (location.pathname === "/" || location.pathname === "/signup") {
      navigate("/chats", { replace: true });
    }

    setUser(userInfo);
  }, [navigate, location.pathname]);

  return (
    <ChatContext.Provider
      value={{
        selectedChat,
        setSelectedChat,
        user,
        setUser,
        notification,
        setNotification,
        chats,
        setChats,
        theme,
        toggleTheme,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const ChatState = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error("ChatState must be used within ChatProvider");
  }
  return context;
};

export default ChatProvider;