import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import { ChatState } from "../../Context/ChatProvider";
import {
  getChatPartnerName,
  formatDateTimeIST,
} from "../../config/ChatLogics";

import ProfileModal from "./ProfileModal";
import SettingsModal from "./SettingsModal";
import UserListItem from "../userAvatar/UserListItem";
import ChatLoading from "../ChatLoading";

import "./SideDrawer.css";

function SideDrawer() {
  const [search, setSearch] = useState("");
  const [searchResult, setSearchResult] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingChat, setLoadingChat] = useState(false);
  const [showDrawer, setShowDrawer] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const bellRef = useRef(null);
  const profileRef = useRef(null);

  const navigate = useNavigate();

  useEffect(() => {
    if (showDrawer) {
      handleSearch();
    }
  }, [showDrawer]);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (bellRef.current && !bellRef.current.contains(e.target)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfileMenu(false);
      }
    };

    if (showNotifications || showProfileMenu) {
      document.addEventListener("mousedown", handleOutsideClick);
    }
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [showNotifications, showProfileMenu]);

  const {
    setSelectedChat,
    user,
    notification,
    setNotification,
    chats,
    setChats,
    theme,
    toggleTheme,
  } = ChatState();

  const logoutHandler = () => {
    localStorage.removeItem("userInfo");
    navigate("/");
  };

  const handleSearch = async () => {
    const searchTerm = search.trim();
    try {
      setLoading(true);
      const { data } = await axios.get(`/api/user?search=${searchTerm}`);
      setSearchResult(data);
    } catch (error) {
      console.error("Search failed:", error);
    } finally {
      setLoading(false);
    }
  };

  const accessChat = async (userId) => {
    try {
      setLoadingChat(true);
      const { data } = await axios.post("/api/chat", { userId });
      if (!chats.find((c) => c._id === data._id)) {
        setChats((prev) => [data, ...prev]);
      }
      setSelectedChat(data);
      setShowDrawer(false);
    } catch {
      console.error("Chat open failed");
    } finally {
      setLoadingChat(false);
    }
  };

  return (
    <>
      <div className="sd-topbar">
        <button className="sd-search-btn" onClick={() => setShowDrawer(true)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          Search Connections
        </button>

        <div className="sd-logo">ChatMind</div>

        <div className="sd-actions">
          <button className="sd-theme-toggle" onClick={toggleTheme}>
            {theme === "dark" ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          <div className="sd-bell" ref={bellRef}>
            <button className="sd-bell-btn" onClick={() => setShowNotifications((p) => !p)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              {notification.length > 0 && <span className="sd-badge">{notification.length}</span>}
            </button>

            {showNotifications && (
              <div className="sd-dropdown">
                {!notification.length && <div className="sd-item">Inbox is clean</div>}
                {notification.map((notif) => (
                  <div
                    key={notif._id}
                    className="sd-item"
                    onClick={() => {
                      setSelectedChat(notif.chat);
                      setNotification((prev) => prev.filter((n) => n !== notif));
                    }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                    {notif.chat.isGroupChat
                      ? `New message in ${notif.chat.chatName}`
                      : `Note from ${getChatPartnerName(user, notif.chat.users)}`}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="sd-profile" ref={profileRef}>
            <img src={user.pic} alt={user.name} onClick={() => setShowProfileMenu((p) => !p)} />
            {showProfileMenu && (
              <div className="sd-dropdown">
                <div className="sd-profile-info">
                  <img src={user.pic} alt={user.name} />
                  <div>
                    <strong>{user.name}</strong>
                    <span>{user.email}</span>
                  </div>
                </div>
                <ProfileModal user={user}>
                  <div className="sd-item">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                    View Account
                  </div>
                </ProfileModal>
                <SettingsModal>
                  <div className="sd-item">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="3" />
                      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                    </svg>
                    Settings
                  </div>
                </SettingsModal>
                <div className="sd-item" onClick={logoutHandler}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" transform="rotate(180)">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                    <polyline points="16 17 21 12 16 7" />
                    <line x1="21" y1="12" x2="9" y2="12" />
                  </svg>
                  Logout Session
                </div>
                <div className="sd-item danger">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    <line x1="10" y1="11" x2="10" y2="17" />
                    <line x1="14" y1="11" x2="14" y2="17" />
                  </svg>
                  Deactivate Account
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {showDrawer && (
        <div className="sd-drawer-overlay">
          <div className="sd-drawer">
            <div className="sd-drawer-header">
              <h2>Find Minds</h2>
              <button className="sd-close-btn" onClick={() => setShowDrawer(false)}>✕</button>
            </div>

            <div className="sd-search-box" style={{ position: "relative" }}>
              <input
                className="input-modern"
                placeholder="Name or email address"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button className="sd-go-btn" onClick={handleSearch}>Find</button>
            </div>

            <div className="sd-results">
              {loading ? (
                <ChatLoading />
              ) : searchResult.length > 0 ? (
                searchResult.map((u) => (
                  <UserListItem key={u._id} user={u} handleFunction={() => accessChat(u._id)} />
                ))
              ) : (
                <div className="sd-loading-text">No travelers found in this lane.</div>
              )}
            </div>

            {loadingChat && <div className="sd-loading-text">Establishing connection...</div>}
          </div>
        </div>
      )}
    </>
  );
}

export default SideDrawer;