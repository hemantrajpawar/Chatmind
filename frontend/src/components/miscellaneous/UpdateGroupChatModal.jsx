import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import axios from "axios";

import { ChatState } from "../../Context/ChatProvider";
import UserBadgeItem from "../userAvatar/UserBadgeItem";
import UserListItem from "../userAvatar/UserListItem";

import "./UpdateGroupChatModal.css";

const UpdateGroupChatModal = ({
  fetchMessages,
  fetchAgain,
  setFetchAgain,
  children
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [groupChatName, setGroupChatName] = useState("");
  const [searchResult, setSearchResult] = useState([]);
  const [loading, setLoading] = useState(false);
  const [renameLoading, setRenameLoading] = useState(false);
  const [showUserList, setShowUserList] = useState(false);

  const { selectedChat, setSelectedChat, user } = ChatState();

  const openModal = () => {
    setIsOpen(true);
    setIsExiting(false);
  };

  const closeModal = () => {
    setIsExiting(true);
    setTimeout(() => {
      setIsOpen(false);
      setIsExiting(false);
      setSearchResult([]);
      setShowUserList(false);
    }, 300);
  };

  const handleSearch = async (query) => {
    if (!query.trim()) {
      setSearchResult([]);
      setShowUserList(false);
      return;
    }

    try {
      setShowUserList(true);
      setLoading(true);
      const { data } = await axios.get(`/api/user?search=${query}`);
      setSearchResult(data);
    } catch {
      console.error("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  const handleRename = async () => {
    if (!groupChatName) return;

    try {
      setRenameLoading(true);
      const { data } = await axios.put("/api/chat/rename", {
        chatId: selectedChat._id,
        chatName: groupChatName,
      });

      setSelectedChat(data);
      setFetchAgain(!fetchAgain);
      setGroupChatName("");
    } catch {
      alert("Failed to rename this hub.");
    } finally {
      setRenameLoading(false);
    }
  };

  const handleAddUser = async (userToAdd) => {
    if (selectedChat.users.find((u) => u._id === userToAdd._id)) {
      alert("This traveler is already in the hub.");
      return;
    }

    if (selectedChat.groupAdmin._id !== user._id) {
      alert("Only the Overseer can bring in new members.");
      return;
    }

    try {
      setLoading(true);
      const { data } = await axios.put("/api/chat/groupadd", {
        chatId: selectedChat._id,
        userId: userToAdd._id,
      });

      setSelectedChat(data);
      setFetchAgain(!fetchAgain);
      setShowUserList(false);
    } catch {
      alert("Failed to add connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (userToRemove) => {
    if (selectedChat.groupAdmin._id !== user._id && userToRemove._id !== user._id) {
      alert("Only the Overseer can sever a connection.");
      return;
    }

    try {
      setLoading(true);
      const { data } = await axios.put("/api/chat/groupremove", {
        chatId: selectedChat._id,
        userId: userToRemove._id,
      });

      userToRemove._id === user._id ? setSelectedChat(null) : setSelectedChat(data);
      setFetchAgain(!fetchAgain);
      fetchMessages();
    } catch {
      alert("Failed to sever connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <span onClick={openModal}>{children}</span>

      {isOpen && createPortal(
        <div className={`ugc-overlay ${isExiting ? 'exit' : ''}`} onClick={closeModal}>
          <div className={`ugc-modal ${isExiting ? 'exit' : ''}`} onClick={(e) => e.stopPropagation()}>
            <button className="ugc-close" onClick={closeModal}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <h2 className="ugc-title">{selectedChat.chatName}</h2>

            <div className="ugc-body">
              <div className="ugc-section">
                <h3 className="ugc-section-title">Members</h3>
                <div className="ugc-users">
                  {selectedChat.users.map((u) => (
                    <UserBadgeItem
                      key={u._id}
                      user={u}
                      admin={selectedChat.groupAdmin}
                      handleFunction={() => handleRemove(u)}
                    />
                  ))}
                </div>
              </div>

              <div className="ugc-section">
                <h3 className="ugc-section-title">Designation</h3>
                <div className="ugc-rename-group">
                  <input
                    className="input-modern"
                    placeholder="New hub designation"
                    value={groupChatName}
                    onChange={(e) => setGroupChatName(e.target.value)}
                  />
                  <button className="ugc-update-btn" onClick={handleRename} disabled={renameLoading}>
                    {renameLoading ? "Saving..." : "Rename"}
                  </button>
                </div>
              </div>

              <div className="ugc-section">
                <h3 className="ugc-section-title">Expand Circle</h3>
                <div className="ugc-search-container">
                  <input
                    className="input-modern"
                    placeholder="Search fellow travelers"
                    onChange={(e) => handleSearch(e.target.value)}
                  />
                </div>

                <div className="ugc-results">
                  {loading ? (
                    <p style={{ textAlign: 'center', color: 'var(--text-dim)', fontSize: '0.9rem' }}>Seeking...</p>
                  ) : (
                    showUserList &&
                    searchResult.map((u) => (
                      <UserListItem
                        key={u._id}
                        user={u}
                        handleFunction={() => handleAddUser(u)}
                      />
                    ))
                  )}
                </div>
              </div>

              <button className="ugc-leave-btn" onClick={() => handleRemove(user)}>
                Depart Hub
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
};

export default UpdateGroupChatModal;